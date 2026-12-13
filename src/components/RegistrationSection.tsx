import { FormEvent, RefObject, useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { CENTER_INFO, COURSES } from '../data/centerData';

const STORAGE_KEY = 'passion_english_registration_v1';

const COURSE_OPTIONS = [
  ...COURSES.map((c) => c.formOptionValue),
  'Tư vấn kiểm tra trình độ chung',
];

const SCHEDULE_OPTIONS = [
  'Buổi sáng (08:00 – 11:30)',
  'Buổi chiều (14:00 – 17:30)',
  'Buổi tối (18:00 – 21:00)',
  'Cuối tuần (Thứ 7 – Chủ Nhật)',
];

interface RegistrationFormValues {
  fullName: string;
  phone: string;
  email: string;
  course: string;
  schedule: string;
  notes: string;
}

interface SubmittedReceipt extends RegistrationFormValues {
  registrationCode: string;
  submittedAt: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  course?: string;
}

interface RegistrationSectionProps {
  selectedCourse: string;
  prefillNote: string;
  prefillSignal: number;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

function validatePhone(raw: string): boolean {
  const cleaned = raw.replace(/[\s.-]/g, '');
  return /^(0|\+84)(3|5|7|8|9)\d{8}$/.test(cleaned);
}

function validateEmail(raw: string): boolean {
  if (!raw.trim()) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw.trim());
}

function generateRegistrationCode(): string {
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `PEC-${suffix}`;
}

export function RegistrationSection({
  selectedCourse,
  prefillNote,
  prefillSignal,
  nameInputRef,
}: RegistrationSectionProps) {
  const [values, setValues] = useState<RegistrationFormValues>({
    fullName: '',
    phone: '',
    email: '',
    course: selectedCourse || COURSE_OPTIONS[0],
    schedule: SCHEDULE_OPTIONS[2],
    notes: prefillNote || '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as SubmittedReceipt;
      }
    } catch {
      // Ignore storage read errors in restricted iframe environments
    }
    return null;
  });

  // Sync external course selection or roadmap prefill into the form
  useEffect(() => {
    if (prefillSignal === 0) return;
    setReceipt(null);
    setValues((prev) => ({
      ...prev,
      course: selectedCourse || prev.course,
      notes: prefillNote ? prefillNote : prev.notes,
    }));
    setErrors((prev) => ({ ...prev, course: undefined }));
  }, [selectedCourse, prefillNote, prefillSignal]);

  const handleFieldChange = (
    field: keyof RegistrationFormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText('0398677634');
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      setCopiedPhone(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FormErrors = {};
    if (values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Vui lòng nhập họ và tên học viên hoặc phụ huynh.';
    }
    if (!values.phone.trim()) {
      nextErrors.phone = 'Vui lòng nhập số điện thoại để trung tâm liên hệ.';
    } else if (!validatePhone(values.phone)) {
      nextErrors.phone = 'Số điện thoại chưa đúng định dạng Việt Nam (ví dụ: 0398 677 634).';
    }
    if (!validateEmail(values.email)) {
      nextErrors.email = 'Địa chỉ email chưa đúng định dạng (ví dụ: ten@gmail.com).';
    }
    if (!values.course) {
      nextErrors.course = 'Vui lòng chọn khóa học quan tâm.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      const nextReceipt: SubmittedReceipt = {
        ...values,
        fullName: values.fullName.trim(),
        phone: values.phone.trim(),
        email: values.email.trim(),
        notes: values.notes.trim(),
        registrationCode: generateRegistrationCode(),
        submittedAt: new Intl.DateTimeFormat('vi-VN', {
          hour: '2-digit',
          minute: '2-digit',
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
        }).format(new Date()),
      };

      setReceipt(nextReceipt);
      setIsSubmitting(false);

      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextReceipt));
      } catch {
        // Ignore storage write errors
      }
    }, 350);
  };

  const handleRegisterAnother = () => {
    setReceipt(null);
    setValues((prev) => ({
      ...prev,
      fullName: '',
      phone: '',
      email: '',
      notes: '',
    }));
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 50);
  };

  return (
    <section
      id="dang-ky"
      className="py-16 lg:py-24 bg-green-50/40 border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: Process steps + Real center contact info */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-sm font-semibold text-green-700 mb-2">
                Đăng ký kiểm tra trình độ & học thử miễn phí
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight mb-4">
                Bắt đầu lộ trình tiếng Anh rõ ràng ngay tuần này
              </h2>
              <p className="text-base text-slate-600 leading-relaxed mb-8">
                Điền thông tin ngắn gọn bên cạnh. Giáo viên tư vấn của Anh Ngữ Passion sẽ liên hệ
                xác nhận lịch kiểm tra trình độ miễn phí và sắp xếp lớp phù hợp nhất.
              </p>

              {/* 3 transparent next steps */}
              <ol className="space-y-4 mb-10">
                <li className="flex items-start gap-3.5">
                  <span className="font-display text-sm font-bold text-green-700 tabular-nums mt-0.5">
                    01.
                  </span>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    <strong className="font-semibold text-slate-950">Liên hệ trong 30 phút:</strong>{' '}
                    Tư vấn viên gọi xác nhận nhu cầu và khung giờ rảnh của học viên.
                  </p>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="font-display text-sm font-bold text-green-700 tabular-nums mt-0.5">
                    02.
                  </span>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    <strong className="font-semibold text-slate-950">Kiểm tra trình độ miễn phí:</strong>{' '}
                    Đánh giá nhanh ngữ pháp, phát âm và phản xạ trong 20–30 phút.
                  </p>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="font-display text-sm font-bold text-green-700 tabular-nums mt-0.5">
                    03.
                  </span>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    <strong className="font-semibold text-slate-950">Học thử & nhận lộ trình:</strong>{' '}
                    Trải nghiệm trực tiếp lớp học trước khi quyết định ghi danh chính thức.
                  </p>
                </li>
              </ol>
            </div>

            {/* Verified contact information block */}
            <div className="pt-8 border-t border-slate-200 space-y-4">
              <p className="font-display text-base font-bold text-slate-950">
                Thông tin liên hệ trực tiếp
              </p>

              <div className="flex items-start gap-3 text-sm">
                <MapPin className="w-4 h-4 text-green-700 shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-medium text-slate-900">{CENTER_INFO.addressPrimary}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Mã bản đồ: {CENTER_INFO.addressPlusCode}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <Clock className="w-4 h-4 text-green-700 shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-medium text-slate-900">{CENTER_INFO.hoursShort}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{CENTER_INFO.closingNote}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <Phone className="w-4 h-4 text-green-700 shrink-0 mt-1" aria-hidden="true" />
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={CENTER_INFO.phoneHref}
                    className="font-display text-lg font-extrabold text-green-700 hover:text-green-800 tabular-nums"
                  >
                    {CENTER_INFO.phoneDisplay}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="inline-flex items-center gap-1.5 min-h-[34px] px-2.5 py-1 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-green-600 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedPhone ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-green-600" aria-hidden="true" />
                        <span>Đã sao chép</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                        <span>Sao chép số</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={CENTER_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-700 hover:text-green-800 underline underline-offset-4"
                >
                  <span>Mở chỉ đường trên Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Registration form or confirmation receipt */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
              {receipt ? (
                <div role="status" aria-live="polite" className="py-2">
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-green-50 border border-green-200 flex items-center justify-center text-green-700">
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <img
                      src={CENTER_INFO.logoSrc}
                      alt="Logo Anh Ngữ Passion"
                      referrerPolicy="no-referrer"
                      className="h-14 w-auto object-contain"
                    />
                  </div>

                  <p className="text-xs font-semibold text-green-700 mb-1">
                    Đăng ký thành công · Mã hồ sơ {receipt.registrationCode}
                  </p>
                  <h3 className="font-display text-2xl font-extrabold text-slate-950 mb-2">
                    Cảm ơn {receipt.fullName}!
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    Anh Ngữ Passion đã ghi nhận yêu cầu tư vấn khóa học của bạn lúc{' '}
                    <span className="tabular-nums font-medium text-slate-800">
                      {receipt.submittedAt}
                    </span>
                    . Giáo viên tư vấn sẽ liên hệ qua số{' '}
                    <span className="tabular-nums font-semibold text-slate-900">
                      {receipt.phone}
                    </span>{' '}
                    trong khung giờ làm việc.
                  </p>

                  {/* Summary table */}
                  <dl className="divide-y divide-slate-100 border-y border-slate-200 text-sm mb-6">
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-slate-500">Khóa học quan tâm</dt>
                      <dd className="font-semibold text-slate-900 text-right">{receipt.course}</dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-slate-500">Khung giờ dự kiến</dt>
                      <dd className="font-medium text-slate-800 text-right">{receipt.schedule}</dd>
                    </div>
                    {receipt.email && (
                      <div className="py-3 flex justify-between gap-4">
                        <dt className="text-slate-500">Email nhận lịch</dt>
                        <dd className="font-medium text-slate-800 text-right">{receipt.email}</dd>
                      </div>
                    )}
                    {receipt.notes && (
                      <div className="py-3 flex justify-between gap-4">
                        <dt className="text-slate-500 shrink-0">Ghi chú</dt>
                        <dd className="text-slate-700 text-right max-w-[38ch]">{receipt.notes}</dd>
                      </div>
                    )}
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={CENTER_INFO.phoneHref}
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 rounded-xl transition-colors whitespace-nowrap"
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      <span className="tabular-nums">Gọi ngay {CENTER_INFO.phoneDisplay}</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleRegisterAnother}
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:border-green-700 hover:text-green-800 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      <span>Đăng ký cho học viên khác</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="mb-6">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-950">
                      Phiếu đăng ký khóa học
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">
                      Miễn phí kiểm tra trình độ đầu vào và học thử 1 buổi tại trung tâm.
                    </p>
                  </div>

                  <div className="space-y-5">
                    {/* Name + Phone row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="reg-fullname"
                          className="block text-sm font-semibold text-slate-800 mb-1.5"
                        >
                          Họ và tên <span className="text-red-600">*</span>
                        </label>
                        <input
                          ref={nameInputRef}
                          id="reg-fullname"
                          name="fullName"
                          type="text"
                          autoComplete="name"
                          required
                          value={values.fullName}
                          onChange={(e) => handleFieldChange('fullName', e.target.value)}
                          placeholder="Ví dụ: Nguyễn Minh Anh"
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={errors.fullName ? 'err-fullname' : undefined}
                          className={`w-full min-h-[46px] px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-xl transition-colors placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                            errors.fullName
                              ? 'border-red-500 focus:ring-red-200'
                              : 'border-slate-300 focus:border-green-600 focus:ring-green-100'
                          }`}
                        />
                        {errors.fullName && (
                          <p
                            id="err-fullname"
                            className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-700"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{errors.fullName}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="reg-phone"
                          className="block text-sm font-semibold text-slate-800 mb-1.5"
                        >
                          Số điện thoại / Zalo <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="reg-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          required
                          value={values.phone}
                          onChange={(e) => handleFieldChange('phone', e.target.value)}
                          placeholder="Ví dụ: 0398 677 634"
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'err-phone' : undefined}
                          className={`w-full min-h-[46px] px-3.5 py-2.5 text-sm text-slate-900 tabular-nums bg-white border rounded-xl transition-colors placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                            errors.phone
                              ? 'border-red-500 focus:ring-red-200'
                              : 'border-slate-300 focus:border-green-600 focus:ring-green-100'
                          }`}
                        />
                        {errors.phone && (
                          <p
                            id="err-phone"
                            className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-700"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Course selector */}
                    <div>
                      <label
                        htmlFor="reg-course"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        Khóa học quan tâm <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="reg-course"
                        name="course"
                        value={values.course}
                        onChange={(e) => handleFieldChange('course', e.target.value)}
                        aria-invalid={Boolean(errors.course)}
                        className="w-full min-h-[46px] px-3.5 py-2.5 text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                      >
                        {COURSE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.course && (
                        <p className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{errors.course}</span>
                        </p>
                      )}
                    </div>

                    {/* Schedule + Email row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="reg-schedule"
                          className="block text-sm font-semibold text-slate-800 mb-1.5"
                        >
                          Khung giờ thuận tiện
                        </label>
                        <select
                          id="reg-schedule"
                          name="schedule"
                          value={values.schedule}
                          onChange={(e) => handleFieldChange('schedule', e.target.value)}
                          className="w-full min-h-[46px] px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                        >
                          {SCHEDULE_OPTIONS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="reg-email"
                          className="block text-sm font-semibold text-slate-800 mb-1.5"
                        >
                          Email <span className="font-normal text-slate-400">(không bắt buộc)</span>
                        </label>
                        <input
                          id="reg-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={values.email}
                          onChange={(e) => handleFieldChange('email', e.target.value)}
                          placeholder="ten@gmail.com"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'err-email' : undefined}
                          className={`w-full min-h-[46px] px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-xl transition-colors placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                            errors.email
                              ? 'border-red-500 focus:ring-red-200'
                              : 'border-slate-300 focus:border-green-600 focus:ring-green-100'
                          }`}
                        />
                        {errors.email && (
                          <p
                            id="err-email"
                            className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-700"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Notes */}
                    <div>
                      <label
                        htmlFor="reg-notes"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        Lớp hiện tại hoặc mục tiêu mong muốn{' '}
                        <span className="font-normal text-slate-400">(tùy chọn)</span>
                      </label>
                      <textarea
                        id="reg-notes"
                        name="notes"
                        rows={3}
                        value={values.notes}
                        onChange={(e) => handleFieldChange('notes', e.target.value)}
                        placeholder="Ví dụ: Học sinh lớp 8 muốn kèm 1-1 lấy lại gốc hoặc chuẩn bị thi vào lớp 10..."
                        className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-xl placeholder:text-slate-400 focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 resize-y"
                      />
                    </div>

                    {/* Primary Submit CTA */}
                    <div className="pt-1">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full min-h-[48px] px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-green-600 hover:bg-green-700 disabled:bg-green-400 active:scale-[0.99] rounded-xl transition-all duration-150 cursor-pointer"
                      >
                        {isSubmitting ? 'Đang ghi nhận đăng ký...' : 'Gửi đăng ký nhận tư vấn miễn phí'}
                      </button>
                      <p className="text-xs text-slate-500 mt-3 text-center">
                        Thông tin của bạn được bảo mật và chỉ sử dụng để tư vấn xếp lớp tại Anh Ngữ
                        Passion.
                      </p>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
