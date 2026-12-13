import { useState } from 'react';
import { ArrowRight, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { COURSES, CourseId, CourseItem } from '../data/centerData';
import { ResilientImage } from './ResilientImage';

interface CoursesSectionProps {
  onSelectCourse: (courseOptionValue: string, note?: string) => void;
}

type FilterOption = 'all' | CourseId;

const FILTER_TABS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'Tất cả lộ trình' },
  { id: 'school', label: 'Lớp 1 – 12' },
  { id: 'tutoring', label: '1 kèm 1 hoặc 2' },
  { id: 'ielts', label: 'Luyện thi IELTS' },
];

export function CoursesSection({ onSelectCourse }: CoursesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [expandedSyllabus, setExpandedSyllabus] = useState<Record<CourseId, boolean>>({
    school: false,
    tutoring: false,
    ielts: false,
  });

  const visibleCourses =
    activeFilter === 'all'
      ? COURSES
      : COURSES.filter((course) => course.id === activeFilter);

  const toggleSyllabus = (id: CourseId) => {
    setExpandedSyllabus((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="chuong-trinh" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header + functional segmented filter tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-green-700 mb-2">
              Chương trình đào tạo tại Anh Ngữ Passion
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
              Ba lộ trình trọng tâm, thiết kế sát mục tiêu người học
            </h2>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              Dù bạn là học sinh cần bứt phá điểm số ở trường, cần học kèm riêng 1 kèm 1 hoặc 1 kèm
              2 theo lịch linh hoạt hay đang ôn luyện IELTS, lớp học luôn được xếp đúng trình độ
              ngay từ đầu.
            </p>
          </div>

          {/* Interactive segmented filter control */}
          <div
            role="tablist"
            aria-label="Lọc chương trình học"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-green-50/80 border border-green-100 rounded-xl self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[38px] px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-green-600 text-white shadow-xs'
                      : 'text-slate-700 hover:text-green-800'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric bento layout when viewing all 3 courses, or detailed single-focus card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7">
          {visibleCourses.map((course, idx) => {
            const isAllMode = activeFilter === 'all';
            const isWideFeatured = isAllMode && idx === 0;
            const isFullHorizontal = isAllMode && idx === 2;
            const isSingleView = !isAllMode;

            const colSpanClass = isSingleView
              ? 'lg:col-span-12'
              : isWideFeatured
                ? 'lg:col-span-7'
                : isFullHorizontal
                  ? 'lg:col-span-12'
                  : 'lg:col-span-5';

            return (
              <CourseCard
                key={course.id}
                course={course}
                colSpanClass={colSpanClass}
                horizontal={isFullHorizontal || isSingleView}
                isSyllabusOpen={isSingleView || expandedSyllabus[course.id]}
                canToggleSyllabus={!isSingleView}
                onToggleSyllabus={() => toggleSyllabus(course.id)}
                onSelect={() => onSelectCourse(course.formOptionValue)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface CourseCardProps {
  course: CourseItem;
  colSpanClass: string;
  horizontal: boolean;
  isSyllabusOpen: boolean;
  canToggleSyllabus: boolean;
  onToggleSyllabus: () => void;
  onSelect: () => void;
}

function CourseCard({
  course,
  colSpanClass,
  horizontal,
  isSyllabusOpen,
  canToggleSyllabus,
  onToggleSyllabus,
  onSelect,
}: CourseCardProps) {
  return (
    <article
      className={`${colSpanClass} group bg-slate-50/70 border border-slate-200 rounded-2xl overflow-hidden flex flex-col ${
        horizontal ? 'lg:flex-row lg:items-stretch' : ''
      } transition-colors duration-200 hover:border-slate-300`}
    >
      {/* Visual container */}
      <div
        className={`relative bg-slate-200 overflow-hidden shrink-0 ${
          horizontal ? 'lg:w-[42%] aspect-[4/3] lg:aspect-auto' : 'aspect-[16/10]'
        }`}
      >
        <ResilientImage
          src={course.imageSrc}
          alt={course.imageAlt}
          fallbackTitle={course.title}
          className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      {/* Content body */}
      <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between">
        <div>
          {/* Clean unboxed metadata row */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500 mb-2.5">
            <span className="font-semibold text-green-700 tabular-nums">{course.index}.</span>
            <span>{course.audience}</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>{course.scheduleSummary}</span>
          </div>

          <h3 className="font-display text-2xl font-bold text-slate-950 tracking-tight mb-3">
            {course.title}
          </h3>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
            {course.summary}
          </p>

          {/* Concrete outcomes list */}
          <ul className="space-y-2.5 mb-6">
            {course.outcomes.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                <Check
                  className="w-4 h-4 text-green-600 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Expandable curriculum preview (separated cleanly via hairline border, no nested card box) */}
          {isSyllabusOpen && (
            <div className="pt-5 mb-6 border-t border-slate-200 space-y-3">
              <p className="text-xs font-semibold text-slate-900">
                Các chặng học trong chương trình ({course.duration})
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {course.syllabus.map((step) => (
                  <div key={step.stage}>
                    <p className="text-xs font-semibold text-green-800">{step.stage}</p>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{step.focus}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Action row */}
        <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onSelect}
            className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Đăng ký tư vấn khóa này</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          {canToggleSyllabus && (
            <button
              type="button"
              onClick={onToggleSyllabus}
              aria-expanded={isSyllabusOpen}
              className="inline-flex items-center gap-1.5 min-h-[42px] px-3 py-2 text-xs sm:text-sm font-medium text-slate-600 hover:text-green-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{isSyllabusOpen ? 'Thu gọn lộ trình' : 'Xem chi tiết lộ trình'}</span>
              {isSyllabusOpen ? (
                <ChevronUp className="w-4 h-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
