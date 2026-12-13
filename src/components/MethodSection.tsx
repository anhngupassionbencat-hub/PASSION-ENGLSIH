import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CENTER_INFO,
  COURSES,
  GOAL_OPTIONS,
  GoalType,
  LEARNER_OPTIONS,
  LearnerGroup,
  METHOD_PILLARS,
  getRoadmapRecommendation,
} from '../data/centerData';

interface MethodSectionProps {
  onApplyRecommendation: (courseOptionValue: string, prefillNote: string) => void;
}

export function MethodSection({ onApplyRecommendation }: MethodSectionProps) {
  const [selectedLearner, setSelectedLearner] = useState<LearnerGroup>('student_6_12');
  const [selectedGoal, setSelectedGoal] = useState<GoalType>('scores');

  const recommendation = getRoadmapRecommendation(selectedLearner, selectedGoal);
  const matchedCourse = COURSES.find((c) => c.id === recommendation.courseId) ?? COURSES[0];

  return (
    <section id="phuong-phap" className="py-16 lg:py-24 bg-green-50/40 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left column: Method narrative + Interactive Roadmap Recommender */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-green-700 mb-2">
              Phương pháp {CENTER_INFO.slogan}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight mb-4">
              Gỡ bỏ cách học thuộc máy móc, tập trung vào hiểu sâu và dùng được ngay
            </h2>
            <p className="text-base text-slate-600 leading-relaxed mb-8">
              Nhiều học viên học tiếng Anh nhiều năm nhưng vẫn sợ nói hoặc quên ngữ pháp ngay sau
              kỳ thi. Tại Anh Ngữ Passion, mỗi giờ học đều kết hợp giải thích ngắn gọn và thực hành
              có hướng dẫn trực tiếp.
            </p>

            {/* Interactive quick roadmap selector (single-elevation crisp surface) */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <h3 className="font-display text-lg font-bold text-slate-950 mb-1">
                Gợi ý lộ trình nhanh cho bạn
              </h3>
              <p className="text-xs text-slate-500 mb-5">
                Chọn đối tượng và mục tiêu để xem khóa học phù hợp nhất.
              </p>

              {/* Step 1: Learner Group */}
              <div className="mb-4">
                <p className="text-xs font-semibold text-slate-700 mb-2">1. Người học là ai?</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {LEARNER_OPTIONS.map((opt) => {
                    const active = selectedLearner === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedLearner(opt.id)}
                        aria-pressed={active}
                        className={`min-h-[40px] px-3 py-2 text-left text-xs font-semibold rounded-xl border transition-all duration-150 cursor-pointer ${
                          active
                            ? 'bg-green-50 border-green-600 text-green-900'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Goal */}
              <div className="mb-5">
                <p className="text-xs font-semibold text-slate-700 mb-2">2. Mục tiêu ưu tiên?</p>
                <div className="flex flex-col gap-2">
                  {GOAL_OPTIONS.map((opt) => {
                    const active = selectedGoal === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedGoal(opt.id)}
                        aria-pressed={active}
                        className={`min-h-[40px] px-3.5 py-2 text-left text-xs font-semibold rounded-xl border transition-all duration-150 cursor-pointer ${
                          active
                            ? 'bg-green-50 border-green-600 text-green-900'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Result panel separated via hairline divider (no nested card border) */}
              <div className="pt-5 border-t border-slate-200">
                <p className="text-xs text-slate-500 mb-1">Lộ trình đề xuất</p>
                <p className="font-display text-base font-bold text-slate-950">
                  {recommendation.courseName}
                </p>
                <dl className="mt-3 space-y-1.5 text-xs text-slate-600">
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-500 shrink-0">Thời lượng dự kiến:</dt>
                    <dd className="font-medium text-slate-800 text-right">
                      {recommendation.estimatedDuration}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-500 shrink-0">Nhịp độ học:</dt>
                    <dd className="font-medium text-slate-800 text-right">
                      {recommendation.weeklyPace}
                    </dd>
                  </div>
                </dl>
                <p className="text-xs text-green-800 mt-3 leading-relaxed">
                  Bước đầu tiên: {recommendation.firstStep}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    onApplyRecommendation(
                      matchedCourse.formOptionValue,
                      recommendation.prefillNote
                    )
                  }
                  className="mt-4 w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 rounded-xl transition-colors duration-150 cursor-pointer"
                >
                  <span>Điền sẵn lộ trình này vào form đăng ký</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Right column: Numbered editorial pillars separated by hairline dividers */}
          <div className="lg:col-span-7 lg:pt-2">
            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {METHOD_PILLARS.map((pillar) => (
                <div key={pillar.index} className="py-7 first:pt-6 last:pb-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6">
                  <div className="sm:col-span-2">
                    <span className="font-display text-2xl font-extrabold text-green-700 tabular-nums">
                      {pillar.index}.
                    </span>
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-xl font-bold text-slate-950 mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-2.5">
                      {pillar.description}
                    </p>
                    <p className="text-xs font-medium text-slate-500">{pillar.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
