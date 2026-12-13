import { ArrowRight, Phone } from 'lucide-react';
import { CENTER_INFO, HERO_FACTS } from '../data/centerData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onRegisterClick: () => void;
}

export function HeroSection({ onRegisterClick }: HeroSectionProps) {
  return (
    <section id="top" className="bg-white pt-10 pb-14 lg:pt-14 lg:pb-20 border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 2-column split with items-stretch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left column: Value proposition & primary CTA */}
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              {/* Quiet unboxed metadata kicker */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-slate-600 mb-5">
                <span className="text-green-700 font-semibold">{CENTER_INFO.vietnameseName}</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>Khu Phố 1, Long Nguyên</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="tabular-nums text-slate-700">
                  {CENTER_INFO.googleRating} ★ ({CENTER_INFO.googleReviewCount} đánh giá)
                </span>
              </div>

              <h1
                className="font-display font-extrabold text-slate-950 tracking-tight leading-[1.12] mb-6"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)' }}
              >
                Học nhanh, hiểu ngay —{' '}
                <span className="text-green-700">làm chủ tiếng Anh</span> từ buổi học đầu tiên.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-[54ch] mb-8">
                Lộ trình đào tạo sát thực tế cho học sinh lớp 1–12, lớp học 1 kèm 1 hoặc 1 kèm 2
                cá nhân hóa và luyện thi IELTS. Giáo viên kèm sát từng bài học, chỉnh phát âm trực
                tiếp ngay tại lớp.
              </p>

              {/* Single primary CTA + quiet phone secondary link */}
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onRegisterClick}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-green-600 hover:bg-green-700 active:scale-[0.99] rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Đăng ký kiểm tra trình độ miễn phí</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href={CENTER_INFO.phoneHref}
                  className="inline-flex items-center gap-2 min-h-[48px] px-4 py-3 text-sm sm:text-base font-semibold text-slate-800 hover:text-green-700 transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4 text-green-700" aria-hidden="true" />
                  <span className="tabular-nums">Gọi {CENTER_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Subtle editorial assurance line at bottom of text column */}
            <div className="mt-10 pt-6 border-t border-slate-200/80 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-500">
              <span>Kiểm tra đầu vào 4 kỹ năng miễn phí</span>
              <span aria-hidden="true" className="text-slate-300">
                /
              </span>
              <span>Học thử trải nghiệm trước khi xếp lớp</span>
              <span aria-hidden="true" className="text-slate-300">
                /
              </span>
              <span>Mở cửa đến 21:00 mỗi ngày</span>
            </div>
          </div>

          {/* Right column: Full-height editorial classroom photograph */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[300px] sm:min-h-[380px] lg:min-h-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80">
              <ResilientImage
                src={CENTER_INFO.heroImage}
                alt="Lớp học tiếng Anh tương tác trẻ trung với giáo viên và học viên tại Anh Ngữ Passion"
                fallbackTitle="Anh Ngữ Passion · Long Nguyên"
                priority
                className="w-full h-full object-cover object-center"
              />
              {/* Measured contrast scrim for caption legibility >= 4.5:1 */}
              <div
                className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent px-5 pt-16 pb-5 sm:px-6 sm:pb-6"
                aria-hidden="false"
              >
                <p className="text-xs font-medium text-green-300 tracking-wide mb-1">
                  Phương châm đào tạo · {CENTER_INFO.slogan}
                </p>
                <p className="text-sm sm:text-base font-medium text-white max-w-[46ch] leading-snug">
                  Môi trường cởi mở giúp học viên tự tin phát biểu, hiểu ngay bài mới và ứng dụng
                  trực tiếp trong mỗi buổi học.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column Key Facts strip directly below the hero split */}
        <div className="mt-12 lg:mt-14 pt-8 border-t border-slate-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-slate-200">
            {HERO_FACTS.map((fact, idx) => (
              <div
                key={fact.label}
                className={`${idx > 0 ? 'lg:pl-8' : ''} ${idx < HERO_FACTS.length - 1 ? 'lg:pr-8' : ''}`}
              >
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 tabular-nums tracking-tight">
                  {fact.value}
                </p>
                <p className="text-sm font-semibold text-slate-800 mt-1">{fact.label}</p>
                <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{fact.sublabel}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
