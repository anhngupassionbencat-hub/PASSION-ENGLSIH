import { ExternalLink, Star } from 'lucide-react';
import { CENTER_INFO, REVIEWS } from '../data/centerData';

const RATING_BARS = [
  { stars: 5, percent: 100 },
  { stars: 4, percent: 0 },
  { stars: 3, percent: 0 },
  { stars: 2, percent: 0 },
  { stars: 1, percent: 0 },
];

export function ReviewsSection() {
  return (
    <section id="danh-gia" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-green-700 mb-2">
            Phản hồi từ phụ huynh và học viên
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            Đánh giá 5,0 sao tuyệt đối trên Google Maps
          </h2>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            Sự tiến bộ rõ ràng sau từng học kỳ là lý do phụ huynh và học viên tại Long Nguyên tin
            tưởng giới thiệu Anh Ngữ Passion cho người thân và bạn bè.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left column: Verified Google Maps 5.0 rating breakdown */}
          <div className="lg:col-span-4 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="text-xs font-semibold text-slate-500">Hồ sơ Google Doanh nghiệp</p>
                <p className="font-display text-lg font-bold text-slate-950 mt-0.5">
                  {CENTER_INFO.vietnameseName}
                </p>
              </div>
              <div className="text-right">
                <p className="font-display text-4xl font-extrabold text-slate-950 tabular-nums leading-none">
                  {CENTER_INFO.googleRating}
                </p>
                <p className="text-xs text-slate-500 mt-1 tabular-nums">
                  {CENTER_INFO.googleReviewCount} bài viết
                </p>
              </div>
            </div>

            {/* 5 golden stars */}
            <div className="flex items-center gap-1 mb-5" aria-label="Xếp hạng 5 trên 5 sao">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-amber-400 text-amber-400"
                  aria-hidden="true"
                />
              ))}
              <span className="text-xs font-medium text-slate-600 ml-2">
                100% đánh giá 5 sao
              </span>
            </div>

            {/* Rating bars mirroring real Google review breakdown */}
            <div className="space-y-2.5 mb-6" aria-label="Phân bố điểm đánh giá">
              {RATING_BARS.map((row) => (
                <div key={row.stars} className="flex items-center gap-3 text-xs">
                  <span className="w-3 font-medium text-slate-600 tabular-nums">{row.stars}</span>
                  <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-400 rounded-full"
                      style={{ width: `${row.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-5 border-t border-slate-200">
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Địa điểm: {CENTER_INFO.addressPrimary} ({CENTER_INFO.addressPlusCode}).
              </p>
              <a
                href={CENTER_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full min-h-[42px] px-4 py-2.5 text-sm font-semibold text-green-800 bg-white border border-green-200 hover:border-green-600 hover:bg-green-50 rounded-xl transition-colors duration-150 whitespace-nowrap"
              >
                <span>Xem đánh giá trên Google Maps</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: Concrete learner & parent outcome stories */}
          <div className="lg:col-span-8 grid grid-cols-1 gap-5">
            {REVIEWS.map((review) => (
              <article
                key={review.id}
                className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 mb-3">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="font-semibold text-green-700">{review.course}</span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span className="font-medium text-slate-700">{review.beforeAfter}</span>
                  </div>
                  <span>{review.dateLabel}</span>
                </div>

                <blockquote className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
                  “{review.quote}”
                </blockquote>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-display text-sm font-bold text-slate-950">{review.author}</p>
                  <p className="text-xs text-slate-500">{review.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
