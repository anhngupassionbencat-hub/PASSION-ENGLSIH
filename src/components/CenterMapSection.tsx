import { useCallback, useEffect, useRef, useState } from 'react';
import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  AlertCircle,
  Check,
  Clock,
  Copy,
  ExternalLink,
  LocateFixed,
  MapPin,
  Navigation,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { CENTER_INFO } from '../data/centerData';

const ATTRIBUTION_IDS = ['gmp_mcp_codeassist_v1_aistudio'];
const MAP_SEARCH_QUERY = 'Anh Ngữ Passion 5H4J+PW Long Nguyên Bình Dương';
const DEFAULT_OVERVIEW_CENTER = { lat: 11.15, lng: 106.6 };

type TravelModeChoice = 'driving' | 'walking' | 'transit';

interface ResolvedPlace {
  displayName: string;
  formattedAddress: string;
  location: google.maps.LatLngLiteral;
  rating?: number | null;
  userRatingCount?: number | null;
  googleMapsURI?: string | null;
}

interface RouteSummary {
  distanceText: string;
  durationText: string;
}

const TRAVEL_MODES: { id: TravelModeChoice; label: string; sdkMode: google.maps.TravelModeString }[] = [
  { id: 'driving', label: 'Xe máy / Ô tô', sdkMode: 'DRIVING' },
  { id: 'walking', label: 'Đi bộ', sdkMode: 'WALKING' },
  { id: 'transit', label: 'Xe buýt', sdkMode: 'TRANSIT' },
];

function formatDistance(meters?: number | null): string {
  if (!meters || meters <= 0) return '—';
  if (meters < 1000) return `${Math.round(meters)} m`;
  return `${(meters / 1000).toFixed(1).replace('.', ',')} km`;
}

function formatDuration(durationMillis?: number | null): string {
  if (!durationMillis || durationMillis <= 0) return '—';
  const totalMinutes = Math.max(1, Math.round(durationMillis / 60000));
  if (totalMinutes < 60) return `${totalMinutes} phút`;
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return mins > 0 ? `${hours} giờ ${mins} phút` : `${hours} giờ`;
}

interface InteractiveMapContentProps {
  travelMode: TravelModeChoice;
  routeTrigger: number;
  userOrigin: google.maps.LatLngLiteral | null;
  onPlaceResolved: (place: ResolvedPlace | null) => void;
  onRouteCalculated: (summary: RouteSummary | null, errorMsg: string | null) => void;
}

function InteractiveMapContent({
  travelMode,
  routeTrigger,
  userOrigin,
  onPlaceResolved,
  onRouteCalculated,
}: InteractiveMapContentProps) {
  const map = useMap();
  const status = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');
  const routesLib = useMapsLibrary('routes');
  const [markerRef, marker] = useAdvancedMarkerRef();

  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [infoOpen, setInfoOpen] = useState<boolean>(true);
  const [lookupError, setLookupError] = useState<string | null>(null);

  // Refs for strict request deduplication & imperative polyline storage
  const lastPlaceQueryRef = useRef<string | null>(null);
  const placeInFlightRef = useRef<{ key: string; promise: Promise<void> } | null>(null);
  const lastRouteKeyRef = useRef<string | null>(null);
  const routePolylinesRef = useRef<google.maps.Polyline[]>([]);
  const onPlaceResolvedRef = useRef(onPlaceResolved);
  const onRouteCalculatedRef = useRef(onRouteCalculated);

  onPlaceResolvedRef.current = onPlaceResolved;
  onRouteCalculatedRef.current = onRouteCalculated;

  // Resolve Anh Ngữ Passion coordinates dynamically via Places API (New) — Place.searchByText
  // Doc: https://developers.google.com/maps/documentation/javascript/place-search?utm_campaign=gmp_mcp_codeassist_v1_aistudio
  useEffect(() => {
    if (!placesLib || !map) return;
    if (lastPlaceQueryRef.current === MAP_SEARCH_QUERY) return;

    let cancelled = false;

    const runSearch = () => {
      if (placeInFlightRef.current?.key === MAP_SEARCH_QUERY) {
        return placeInFlightRef.current.promise;
      }

      const promise = placesLib.Place.searchByText({
        textQuery: MAP_SEARCH_QUERY,
        fields: [
          'displayName',
          'formattedAddress',
          'location',
          'rating',
          'userRatingCount',
          'googleMapsURI',
        ],
        maxResultCount: 1,
      })
        .then((response) => {
          if (cancelled) return;
          lastPlaceQueryRef.current = MAP_SEARCH_QUERY;
          const topPlace = response.places?.[0];
          if (topPlace?.location) {
            const loc: google.maps.LatLngLiteral = {
              lat: topPlace.location.lat(),
              lng: topPlace.location.lng(),
            };
            const data: ResolvedPlace = {
              displayName: topPlace.displayName || CENTER_INFO.vietnameseName,
              formattedAddress: topPlace.formattedAddress || CENTER_INFO.addressPrimary,
              location: loc,
              rating: topPlace.rating,
              userRatingCount: topPlace.userRatingCount,
              googleMapsURI: topPlace.googleMapsURI,
            };
            setResolvedPlace(data);
            setLookupError(null);
            onPlaceResolvedRef.current(data);
            map.setCenter(loc);
            map.setZoom(16);
          } else {
            setLookupError('Không tìm thấy vị trí trên Google Maps.');
          }
        })
        .catch(() => {
          if (cancelled) return;
          lastPlaceQueryRef.current = MAP_SEARCH_QUERY;
          setLookupError('Không thể tải dữ liệu địa điểm. Vui lòng kiểm tra kết nối hoặc khóa API.');
        })
        .finally(() => {
          if (placeInFlightRef.current?.key === MAP_SEARCH_QUERY) {
            placeInFlightRef.current = null;
          }
        });

      placeInFlightRef.current = { key: MAP_SEARCH_QUERY, promise };
      return promise;
    };

    void runSearch();

    return () => {
      cancelled = true;
    };
  }, [placesLib, map]);

  // Compute route dynamically via modern Routes API (Route.computeRoutes) when user requests directions
  // Doc: https://developers.google.com/maps/documentation/javascript/routes?utm_campaign=gmp_mcp_codeassist_v1_aistudio
  const originLat = userOrigin?.lat ?? null;
  const originLng = userOrigin?.lng ?? null;
  const destLat = resolvedPlace?.location.lat ?? null;
  const destLng = resolvedPlace?.location.lng ?? null;

  useEffect(() => {
    if (!routesLib || !map || routeTrigger === 0) return;
    if (originLat === null || originLng === null || destLat === null || destLng === null) return;

    const selectedMode =
      TRAVEL_MODES.find((m) => m.id === travelMode)?.sdkMode ?? 'DRIVING';
    const routeKey = `${originLat},${originLng}->${destLat},${destLng}:${selectedMode}:${routeTrigger}`;
    if (lastRouteKeyRef.current === routeKey) return;
    lastRouteKeyRef.current = routeKey;

    let cancelled = false;

    const clearPolylines = () => {
      for (const poly of routePolylinesRef.current) {
        poly.setMap(null);
      }
      routePolylinesRef.current = [];
    };

    const request: google.maps.routes.ComputeRoutesRequest = {
      origin: { lat: originLat, lng: originLng },
      destination: { lat: destLat, lng: destLng },
      travelMode: selectedMode,
      fields: ['path', 'distanceMeters', 'durationMillis', 'viewport'],
    };

    routesLib.Route.computeRoutes(request)
      .then((response) => {
        if (cancelled) return;
        clearPolylines();
        const primaryRoute = response.routes?.[0];
        if (!primaryRoute) {
          onRouteCalculatedRef.current(null, 'Không tìm thấy tuyến đường phù hợp.');
          return;
        }

        const polylines = primaryRoute.createPolylines({
          polylineOptions: {
            strokeColor: '#16a34a',
            strokeOpacity: 0.9,
            strokeWeight: 5,
          },
        });
        for (const poly of polylines) {
          poly.setMap(map);
        }
        routePolylinesRef.current = polylines;

        if (primaryRoute.viewport) {
          map.fitBounds(primaryRoute.viewport);
        }

        onRouteCalculatedRef.current(
          {
            distanceText: formatDistance(primaryRoute.distanceMeters),
            durationText: formatDuration(primaryRoute.durationMillis),
          },
          null
        );
      })
      .catch(() => {
        if (cancelled) return;
        clearPolylines();
        onRouteCalculatedRef.current(
          null,
          'Không thể tính toán lộ trình lúc này. Bạn có thể mở chỉ đường trực tiếp trên Google Maps.'
        );
      });

    return () => {
      cancelled = true;
    };
  }, [routesLib, map, originLat, originLng, destLat, destLng, travelMode, routeTrigger]);

  // Clean up polylines on unmount
  useEffect(() => {
    return () => {
      for (const poly of routePolylinesRef.current) {
        poly.setMap(null);
      }
      routePolylinesRef.current = [];
    };
  }, []);

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="h-[400px] sm:h-[440px] w-full flex flex-col items-center justify-center bg-slate-50 p-6 text-center">
        <AlertCircle className="w-8 h-8 text-amber-600 mb-3" aria-hidden="true" />
        <p className="font-display text-base font-bold text-slate-900">
          Không thể tải bản đồ Google Maps
        </p>
        <p className="text-sm text-slate-600 mt-1 max-w-md">
          Vui lòng kiểm tra kết nối mạng, hạn mức API hoặc quyền truy cập Google Maps Platform theo
          khu vực.
        </p>
      </div>
    );
  }

  return (
    <div className="relative h-[400px] sm:h-[440px] w-full">
      <GoogleMap
        defaultCenter={DEFAULT_OVERVIEW_CENTER}
        defaultZoom={12}
        mapId="DEMO_MAP_ID"
        gestureHandling="cooperative"
        internalUsageAttributionIds={ATTRIBUTION_IDS}
        className="w-full h-full"
      >
        {resolvedPlace && (
          <AdvancedMarker
            ref={markerRef}
            position={resolvedPlace.location}
            title={resolvedPlace.displayName}
            onClick={() => setInfoOpen(true)}
          >
            <Pin background="#16a34a" borderColor="#15803d" glyphColor="#ffffff" scale={1.15} />
          </AdvancedMarker>
        )}

        {userOrigin && (
          <AdvancedMarker position={userOrigin} title="Vị trí của bạn">
            <Pin background="#0f172a" borderColor="#020617" glyphColor="#ffffff" scale={0.95} />
          </AdvancedMarker>
        )}

        {resolvedPlace && infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={260}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="p-1 text-slate-900">
              <p className="font-display font-bold text-sm text-slate-950">
                {resolvedPlace.displayName}
              </p>
              <p className="text-xs text-slate-600 mt-1 leading-snug">
                {resolvedPlace.formattedAddress}
              </p>
              {typeof resolvedPlace.rating === 'number' && (
                <p className="text-xs font-semibold text-green-700 mt-1.5 tabular-nums">
                  {resolvedPlace.rating.toFixed(1).replace('.', ',')} ★
                  {resolvedPlace.userRatingCount ? ` (${resolvedPlace.userRatingCount} đánh giá)` : ''}
                </p>
              )}
              <a
                href={resolvedPlace.googleMapsURI || CENTER_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-green-700 hover:text-green-800 underline underline-offset-2 mt-2"
              >
                <span>Mở trên Google Maps</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>

      {lookupError && (
        <div className="absolute bottom-3 left-3 right-3 sm:right-auto bg-white/95 backdrop-blur-sm border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-700 shadow-sm">
          {lookupError}
        </div>
      )}
    </div>
  );
}

export function CenterMapSection() {
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() ?? '';
  const hasApiKey = apiKey.length > 0;

  const [travelMode, setTravelMode] = useState<TravelModeChoice>('driving');
  const [copiedKey, setCopiedKey] = useState<'address' | 'pluscode' | null>(null);
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [userOrigin, setUserOrigin] = useState<google.maps.LatLngLiteral | null>(null);
  const [routeTrigger, setRouteTrigger] = useState<number>(0);
  const [routeSummary, setRouteSummary] = useState<RouteSummary | null>(null);
  const [routeError, setRouteError] = useState<string | null>(null);
  const [locating, setLocating] = useState<boolean>(false);

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    MAP_SEARCH_QUERY
  )}&travelmode=${travelMode}`;

  const handleCopy = async (text: string, type: 'address' | 'pluscode') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(type);
      window.setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleLocateAndRoute = useCallback(() => {
    if (!navigator.geolocation) {
      setRouteError('Trình duyệt không hỗ trợ định vị. Bạn có thể mở chỉ đường trực tiếp trên Google Maps.');
      return;
    }

    setLocating(true);
    setRouteError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        setUserOrigin({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setRouteTrigger((prev) => prev + 1);
      },
      () => {
        setLocating(false);
        setRouteError('Chưa được cấp quyền vị trí. Vui lòng cho phép định vị hoặc mở Google Maps để chỉ đường.');
      },
      { enableHighAccuracy: false, timeout: 10000 }
    );
  }, []);

  const handleResetRoute = () => {
    setUserOrigin(null);
    setRouteSummary(null);
    setRouteError(null);
    setRouteTrigger(0);
  };

  return (
    <section id="ban-do" className="py-16 lg:py-24 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-green-700 mb-2">
              Vị trí trung tâm & Chỉ đường
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
              Tìm đường đến Anh Ngữ Passion tại Long Nguyên
            </h2>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              Phụ huynh và học viên có thể ghé trực tiếp trung tâm để làm bài kiểm tra đầu vào
              miễn phí và tham quan lớp học từ 08:00 đến 21:00 mỗi ngày.
            </p>
          </div>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 rounded-xl transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <Navigation className="w-4 h-4" aria-hidden="true" />
            <span>Mở chỉ đường trên Google Maps</span>
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Interactive Map container (explicit height per CF2) */}
          <div className="lg:col-span-8 rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 flex flex-col">
            {hasApiKey ? (
              <APIProvider
                apiKey={apiKey}
                language="vi"
                region="VN"
                libraries={['places', 'marker', 'routes']}
              >
                <InteractiveMapContent
                  travelMode={travelMode}
                  routeTrigger={routeTrigger}
                  userOrigin={userOrigin}
                  onPlaceResolved={setResolvedPlace}
                  onRouteCalculated={(summary, err) => {
                    setRouteSummary(summary);
                    setRouteError(err);
                  }}
                />
              </APIProvider>
            ) : (
              <div className="h-[400px] sm:h-[440px] w-full flex flex-col justify-between p-6 sm:p-8 bg-gradient-to-br from-green-50/70 via-white to-slate-50">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-green-600 text-white flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-display text-lg font-bold text-slate-950">
                        {CENTER_INFO.vietnameseName}
                      </p>
                      <p className="text-xs text-slate-600">{CENTER_INFO.addressPrimary}</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-green-800 tabular-nums shrink-0">
                    {CENTER_INFO.googleRating} ★ ({CENTER_INFO.googleReviewCount})
                  </span>
                </div>

                {/* Clean visual location pin schematic */}
                <div className="my-6 py-6 px-5 rounded-xl bg-white border border-slate-200/90 max-w-xl">
                  <p className="text-sm font-semibold text-slate-900 mb-1.5">
                    Bản đồ tương tác Google Maps chưa được kích hoạt khóa API
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Hiện chưa có khóa{' '}
                    <code className="font-mono text-xs text-slate-800">
                      VITE_GOOGLE_MAPS_API_KEY
                    </code>{' '}
                    được cấu hình cho môi trường này. Bạn vẫn có thể mở chỉ đường trực tiếp bằng
                    ứng dụng Google Maps ngay bên dưới.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 rounded-xl transition-colors whitespace-nowrap"
                  >
                    <Navigation className="w-4 h-4" aria-hidden="true" />
                    <span>Chỉ đường bằng Google Maps</span>
                  </a>
                  <a
                    href={CENTER_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-semibold text-green-800 bg-white border border-green-200 hover:border-green-600 rounded-xl transition-colors whitespace-nowrap"
                  >
                    <span>Xem hồ sơ địa điểm</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Right: Directions controls & verified address details */}
          <div className="lg:col-span-4 bg-slate-50/70 border border-slate-200 rounded-2xl p-6 flex flex-col justify-between">
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold text-green-700 mb-1">
                  Tùy chọn phương tiện di chuyển
                </p>
                <div
                  role="group"
                  aria-label="Chọn phương tiện chỉ đường"
                  className="grid grid-cols-3 gap-1.5 p-1 bg-white border border-slate-200 rounded-xl mt-2"
                >
                  {TRAVEL_MODES.map((mode) => {
                    const active = travelMode === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setTravelMode(mode.id)}
                        aria-pressed={active}
                        className={`min-h-[38px] px-2 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-green-600 text-white'
                            : 'text-slate-700 hover:text-green-800 hover:bg-green-50'
                        }`}
                      >
                        {mode.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {hasApiKey && (
                <div className="pt-4 border-t border-slate-200">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleLocateAndRoute}
                      disabled={locating || !resolvedPlace}
                      className="flex-1 inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-green-600 hover:bg-green-700 disabled:bg-green-300 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <LocateFixed className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {locating ? 'Đang lấy vị trí...' : 'Tính lộ trình từ vị trí của tôi'}
                      </span>
                    </button>

                    {routeSummary && (
                      <button
                        type="button"
                        onClick={handleResetRoute}
                        aria-label="Xóa tuyến đường"
                        className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  {routeSummary && (
                    <div className="mt-3 pt-3 border-t border-slate-200 flex items-center justify-between text-xs">
                      <span className="text-slate-600">
                        Quãng đường:{' '}
                        <strong className="text-slate-950 tabular-nums">
                          {routeSummary.distanceText}
                        </strong>
                      </span>
                      <span className="text-slate-600">
                        Dự kiến:{' '}
                        <strong className="text-green-700 tabular-nums">
                          {routeSummary.durationText}
                        </strong>
                      </span>
                    </div>
                  )}

                  {routeError && (
                    <p className="mt-2.5 text-xs text-red-700 flex items-start gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{routeError}</span>
                    </p>
                  )}
                </div>
              )}

              {/* Verified location details */}
              <div className="pt-4 border-t border-slate-200 space-y-3.5 text-sm">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-green-700 shrink-0 mt-1" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-slate-900">
                      {resolvedPlace?.formattedAddress || CENTER_INFO.addressPrimary}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{CENTER_INFO.addressPlusCode}</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <button
                        type="button"
                        onClick={() => handleCopy(CENTER_INFO.addressPrimary, 'address')}
                        className="inline-flex items-center gap-1 min-h-[32px] px-2.5 py-1 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-green-600 rounded-lg transition-colors cursor-pointer"
                      >
                        {copiedKey === 'address' ? (
                          <>
                            <Check className="w-3 h-3 text-green-600" aria-hidden="true" />
                            <span>Đã chép địa chỉ</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3 text-slate-500" aria-hidden="true" />
                            <span>Chép địa chỉ</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopy(CENTER_INFO.addressPlusCode, 'pluscode')}
                        className="inline-flex items-center gap-1 min-h-[32px] px-2.5 py-1 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-green-600 rounded-lg transition-colors cursor-pointer"
                      >
                        {copiedKey === 'pluscode' ? (
                          <>
                            <Check className="w-3 h-3 text-green-600" aria-hidden="true" />
                            <span>Đã chép mã bản đồ</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3 text-slate-500" aria-hidden="true" />
                            <span>Chép mã 5H4J+PW</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-green-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-slate-900">{CENTER_INFO.hoursShort}</p>
                    <p className="text-xs text-slate-500">{CENTER_INFO.closingNote}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-green-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <a
                      href={CENTER_INFO.phoneHref}
                      className="font-display font-bold text-green-700 hover:text-green-800 tabular-nums"
                    >
                      {CENTER_INFO.phoneDisplay}
                    </a>
                    <p className="text-xs text-slate-500">Hỗ trợ chỉ đường & đặt lịch kiểm tra</p>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-[11px] text-slate-500 pt-4 mt-5 border-t border-slate-200 leading-relaxed">
              Tính năng bản đồ sử dụng dịch vụ Google Maps và tuân thủ{' '}
              <a
                href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-700"
              >
                Điều khoản sử dụng bổ sung của Google Maps
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
