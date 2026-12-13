export type CourseId = 'school' | 'tutoring' | 'ielts';

export interface CourseItem {
  id: CourseId;
  index: string;
  title: string;
  shortLabel: string;
  audience: string;
  duration: string;
  scheduleSummary: string;
  summary: string;
  outcomes: string[];
  syllabus: {
    stage: string;
    focus: string;
  }[];
  imageSrc: string;
  imageAlt: string;
  formOptionValue: string;
}

export interface MethodPillar {
  index: string;
  title: string;
  description: string;
  detail: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  role: string;
  course: string;
  beforeAfter: string;
  quote: string;
  dateLabel: string;
}

export interface RoadmapRecommendation {
  courseId: CourseId;
  courseName: string;
  estimatedDuration: string;
  weeklyPace: string;
  firstStep: string;
  prefillNote: string;
}

export const CENTER_INFO = {
  brandName: 'Anh Ngữ Passion',
  fullName: 'Passion English Center — Anh Ngữ Passion',
  vietnameseName: 'Anh Ngữ Passion',
  tagline: 'Education for Development',
  slogan: 'Học Nhanh – Hiểu Ngay',
  logoSrc: '/assets/aistudio/Thi_t_k__ch_a_c__t_n__1__b58321e2.png',
  phoneDisplay: '0398.677.634',
  phoneInternational: '+84 398 677 634',
  phoneHref: 'tel:+84398677634',
  addressPrimary: 'Khu Phố 1, Long Nguyên, TP. Hồ Chí Minh',
  addressPlusCode: '5H4J+PW Long Nguyên, Bình Dương, Việt Nam',
  hoursShort: '08:00 – 21:00 (Thứ 2 – Chủ Nhật)',
  closingNote: 'Mở cửa hàng ngày · Đóng cửa vào 21:00',
  googleRating: '5,0',
  googleReviewCount: 22,
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Anh+Ng%E1%BB%AF+Passion+5H4J%2BPW+Long+Nguy%C3%AAn',
  heroImage: '/src/assets/images/hero_passion_classroom_1797143245863.jpg',
};

export const HERO_FACTS = [
  {
    value: '5,0 / 5,0',
    label: 'Đánh giá trên Google Maps',
    sublabel: '22/22 lượt đánh giá 5 sao tuyệt đối',
  },
  {
    value: '3 lộ trình',
    label: 'Chương trình trọng tâm',
    sublabel: 'Lớp 1–12, Học 1 kèm 1 hoặc 2 & Luyện thi IELTS',
  },
  {
    value: '1 – 2 hoặc nhỏ',
    label: 'Quy mô kèm sát từng bạn',
    sublabel: 'Có lớp kèm riêng 1–1, 1–2 và lớp nhóm nhỏ',
  },
  {
    value: '08:00 – 21:00',
    label: 'Lịch học linh hoạt cả tuần',
    sublabel: 'Khu Phố 1, Long Nguyên',
  },
];

export const COURSES: CourseItem[] = [
  {
    id: 'school',
    index: '01',
    title: 'Tiếng Anh Lớp 1 – 12',
    shortLabel: 'Lớp 1 – 12',
    audience: 'Học sinh Tiểu học, THCS & THPT',
    duration: 'Lộ trình theo học kỳ & năm học',
    scheduleSummary: '3 buổi/tuần · Chiều hoặc Tối',
    summary:
      'Xây nền tảng ngữ pháp, từ vựng và phát âm chuẩn ngay từ bậc Tiểu học đến THPT. Bám sát khung chương trình Bộ GD&ĐT kết hợp rèn kỹ năng nói tự tin trên lớp.',
    outcomes: [
      'Củng cố toàn bộ ngữ pháp trọng tâm và kỹ năng làm bài kiểm tra đạt điểm 8–10.',
      'Ôn luyện chuyên sâu kỳ thi chuyển cấp lớp 9 lên 10 và thi tốt nghiệp THPT.',
      'Sửa lỗi phát âm sớm, hình thành phản xạ nghe – nói tự nhiên thay vì học vẹt.',
    ],
    syllabus: [
      {
        stage: 'Tiểu học (Lớp 1 – 5)',
        focus: 'Đánh vần Phonics chuẩn, từ vựng theo chủ đề gần gũi và phản xạ hỏi – đáp tự tin.',
      },
      {
        stage: 'THCS (Lớp 6 – 9)',
        focus: 'Hệ thống hóa 12 thì & cấu trúc câu, kỹ năng đọc hiểu, viết đoạn và luyện đề thi vào lớp 10.',
      },
      {
        stage: 'THPT (Lớp 10 – 12)',
        focus: 'Nâng cao vốn từ học thuật, chiến thuật giải đề chuẩn cấu trúc Bộ GD&ĐT và viết luận.',
      },
    ],
    imageSrc: '/src/assets/images/course_school_english_1797143245247.jpg',
    imageAlt: 'Học sinh phổ thông học tiếng Anh tương tác cùng giáo viên tại Anh Ngữ Passion',
    formOptionValue: 'Tiếng Anh Lớp 1 – 12',
  },
  {
    id: 'tutoring',
    index: '02',
    title: 'Học 1 Kèm 1 hoặc 1 Kèm 2',
    shortLabel: '1 kèm 1 hoặc 2',
    audience: 'Học sinh, sinh viên & người đi làm cần kèm sát riêng',
    duration: 'Cá nhân hóa theo mục tiêu',
    scheduleSummary: 'Lịch học linh hoạt 100% theo học viên',
    summary:
      'Lớp kèm riêng 1 giáo viên hướng dẫn 1 hoặc 2 học viên, thiết kế giáo án bám sát đúng điểm yếu và mục tiêu thực tế: lấy lại gốc, phản xạ giao tiếp cấp tốc hoặc ôn thi trọng tâm.',
    outcomes: [
      '100% thời lượng tương tác trực tiếp với giáo viên, sửa từng lỗi phát âm và ngữ pháp ngay tại chỗ.',
      'Chủ động chọn khung giờ học và điều chỉnh tốc độ nhanh – chậm theo khả năng tiếp thu.',
      'Lựa chọn học 1 kèm 1 chuyên sâu hoặc 1 kèm 2 cùng bạn bè/người thân để tối ưu chi phí.',
    ],
    syllabus: [
      {
        stage: 'Giai đoạn 1 · Chẩn đoán & Lập giáo án riêng',
        focus: 'Đánh giá kỹ điểm yếu hiện tại và thiết kế lộ trình cá nhân hóa cho 1 hoặc 2 học viên.',
      },
      {
        stage: 'Giai đoạn 2 · Kèm sát & Thực hành liên tục',
        focus: 'Tập trung tối đa vào kỹ năng mục tiêu (lấy gốc, giao tiếp công việc, phát âm hoặc luyện đề).',
      },
      {
        stage: 'Giai đoạn 3 · Đánh giá & Tối ưu đầu ra',
        focus: 'Kiểm tra tiến độ sau mỗi 8–10 buổi, tinh chỉnh bài học để đạt kết quả nhanh nhất.',
      },
    ],
    imageSrc: '/src/assets/images/course_communication_1797143248236.jpg',
    imageAlt: 'Học viên học tiếng Anh 1 kèm 1 và 1 kèm 2 tương tác trực tiếp cùng giáo viên',
    formOptionValue: 'Học 1 kèm 1 hoặc 1 kèm 2',
  },
  {
    id: 'ielts',
    index: '03',
    title: 'Luyện Thi IELTS',
    shortLabel: 'Luyện thi IELTS',
    audience: 'Học sinh cấp 3, sinh viên & người cần chứng chỉ',
    duration: '3 – 8 tháng theo đầu vào',
    scheduleSummary: 'Lớp kèm sát + Chữa bài 1-1 mỗi tuần',
    summary:
      'Lộ trình cá nhân hóa từ Pre-IELTS đến mục tiêu 6.5+ / 7.5+. Tập trung tư duy lập luận mạch lạc, tối ưu thời gian làm bài và sửa trực tiếp lỗi mất điểm.',
    outcomes: [
      'Chữa bài Writing Task 1 & Task 2 chi tiết theo 4 tiêu chí chấm điểm chính thức.',
      'Luyện nói Speaking 1-1 theo bộ chủ đề cập nhật từng quý, loại bỏ lối trả lời học thuộc.',
      'Thi thử full 4 kỹ năng định kỳ mỗi 4 tuần để đo sát tiến độ tăng band.',
    ],
    syllabus: [
      {
        stage: 'Pre-IELTS & Foundation (0 – 5.0)',
        focus: 'Xây nền từ vựng học thuật, ngữ pháp ứng dụng và làm quen cấu trúc 4 kỹ năng.',
      },
      {
        stage: 'IELTS Intensive (5.0 – 6.5)',
        focus: 'Chiến thuật xử lý mọi dạng đề Reading/Listening, khung lập luận Writing và phát triển ý Speaking.',
      },
      {
        stage: 'IELTS Target 7.0+',
        focus: 'Tinh chỉnh độ tự nhiên của từ vựng, tối ưu mạch liên kết và rèn tâm lý phòng thi thực tế.',
      },
    ],
    imageSrc: '/src/assets/images/course_ielts_prep_1797143247901.jpg',
    imageAlt: 'Giáo viên kèm 1-1 bài viết và kỹ năng luyện thi IELTS cho học viên',
    formOptionValue: 'Luyện Thi IELTS',
  },
];

export const METHOD_PILLARS: MethodPillar[] = [
  {
    index: '01',
    title: 'Hiểu bản chất ngay tại lớp',
    description:
      'Thay vì chép công thức dài dòng, giáo viên trực quan hóa cấu trúc bằng tình huống gần gũi giúp học viên hiểu ngay quy luật và nhớ lâu ngay trong buổi học.',
    detail: 'Áp dụng cho cả ngữ pháp học đường lẫn giao tiếp thực tế',
  },
  {
    index: '02',
    title: 'Thực hành liên tục 70% thời lượng',
    description:
      'Mỗi điểm kiến thức mới đều được đưa vào thực hành nói, viết câu và phản xạ cặp đôi ngay lập tức để xóa bỏ cảm giác ngại ngùng khi dùng tiếng Anh.',
    detail: 'Không ngồi nghe giảng thụ động một chiều',
  },
  {
    index: '03',
    title: 'Sĩ số nhỏ, sửa lỗi tận nơi',
    description:
      'Mỗi lớp giữ quy mô gọn 10–12 học viên để giáo viên theo sát từng bài viết, chỉnh trực tiếp từng âm cuối và gửi báo cáo tiến độ rõ ràng cho phụ huynh.',
    detail: 'Theo dõi sát từng học viên qua từng tuần học',
  },
  {
    index: '04',
    title: 'Đánh giá đầu vào chuẩn xác',
    description:
      'Học viên được kiểm tra miễn phí 4 kỹ năng và học thử trước khi xếp lớp, đảm bảo đúng trình độ, không bị quá tải hay học lại kiến thức đã vững.',
    detail: 'Kiểm tra & tư vấn lộ trình hoàn toàn miễn phí',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Chị Nguyễn Thị Thanh Thảo',
    role: 'Phụ huynh bé Minh Khang (Lớp 7)',
    course: 'Tiếng Anh Lớp 1 – 12',
    beforeAfter: 'Từ 6,2 lên 9,0 điểm học kỳ sau 1 học kỳ',
    quote:
      'Trước đây bé rất sợ môn Anh vì mất gốc ngữ pháp, về nhà không tự làm bài được. Học ở Anh Ngữ Passion cô giảng chậm, dễ hiểu và tuần nào cũng nhắn tình hình học tập. Giờ bé tự giác học từ vựng và điểm kiểm tra giữa kỳ vừa rồi đạt 9,0.',
    dateLabel: 'Đánh giá 5 sao · Google Maps',
  },
  {
    id: 'rev-2',
    author: 'Trần Hoàng Phúc',
    role: 'Nhân viên kỹ thuật khu vực Bến Cát',
    course: 'Học 1 kèm 1 hoặc 1 kèm 2',
    beforeAfter: 'Tự tin trao đổi công việc với chuyên gia nước ngoài sau 4 tháng',
    quote:
      'Mình đăng ký lớp học 1 kèm 2 cùng đồng nghiệp vào ca tối sau 18h30. Giáo viên soạn giáo án sát đúng từ vựng công việc, buổi nào cũng được kèm nói liên tục và chỉnh phát âm rất kỹ. Sau 4 tháng mình đã nghe bắt ý nhanh và tự tin hẳn khi tiếp khách.',
    dateLabel: 'Đánh giá 5 sao · Google Maps',
  },
  {
    id: 'rev-3',
    author: 'Lê Ngọc Bảo Trân',
    role: 'Học sinh lớp 11 · Mục tiêu xét tuyển đại học',
    course: 'Luyện Thi IELTS',
    beforeAfter: 'Tăng từ đầu vào 4.5 lên 6.5 IELTS Overall sau 6 tháng',
    quote:
      'Điều em thích nhất là phần chữa Writing và luyện Speaking 1-1 cực kỳ chi tiết. Giáo viên chỉ rõ câu nào bị diễn đạt kiểu Việt hóa và gợi ý cách viết tự nhiên hơn. Nhờ bám sát lộ trình ở trung tâm mà em đạt 6.5 ngay lần thi đầu tiên.',
    dateLabel: 'Đánh giá 5 sao · Google Maps',
  },
];

export type LearnerGroup = 'student_1_5' | 'student_6_12' | 'adult' | 'ielts_seeker';
export type GoalType = 'scores' | 'speaking' | 'exam';

export const LEARNER_OPTIONS: { id: LearnerGroup; label: string }[] = [
  { id: 'student_1_5', label: 'Học sinh Lớp 1 – 5' },
  { id: 'student_6_12', label: 'Học sinh Lớp 6 – 12' },
  { id: 'adult', label: 'Sinh viên / Người đi làm' },
  { id: 'ielts_seeker', label: 'Người cần chứng chỉ IELTS' },
];

export const GOAL_OPTIONS: { id: GoalType; label: string }[] = [
  { id: 'scores', label: 'Cải thiện điểm số & chắc ngữ pháp' },
  { id: 'speaking', label: 'Học kèm riêng 1–1 / 1–2 tiến bộ nhanh' },
  { id: 'exam', label: 'Thi chuyển cấp / THPT / IELTS' },
];

export function getRoadmapRecommendation(
  learner: LearnerGroup,
  goal: GoalType
): RoadmapRecommendation {
  if (learner === 'ielts_seeker' || (learner === 'student_6_12' && goal === 'exam')) {
    if (learner === 'student_6_12' && goal === 'exam') {
      return {
        courseId: 'ielts',
        courseName: 'Luyện Thi IELTS (hoặc Ôn thi Chuyển cấp / THPT)',
        estimatedDuration: '4 – 6 tháng theo năng lực đầu vào',
        weeklyPace: '3 buổi/tuần + 1 buổi chữa bài Writing/Speaking',
        firstStep: 'Làm bài kiểm tra xếp lớp 4 kỹ năng miễn phí tại trung tâm (30 phút).',
        prefillNote:
          'Mục tiêu ôn thi chuyển cấp / THPT / chứng chỉ IELTS, mong muốn kiểm tra trình độ đầu vào.',
      };
    }
    return {
      courseId: 'ielts',
      courseName: 'Luyện Thi IELTS',
      estimatedDuration: '3 – 6 tháng (cam kết bám sát band mục tiêu)',
      weeklyPace: '3 buổi học chính + chữa bài 1-1 & thi thử định kỳ',
      firstStep: 'Đánh giá đầu vào 4 kỹ năng miễn phí để xác định chính xác band hiện tại.',
      prefillNote: 'Cần lộ trình luyện thi IELTS cá nhân hóa và lịch thi thử đầu vào.',
    };
  }

  if (learner === 'adult' || goal === 'speaking') {
    if (learner === 'student_1_5') {
      return {
        courseId: 'tutoring',
        courseName: 'Học 1 Kèm 1 hoặc 1 Kèm 2 (Khối Tiểu học)',
        estimatedDuration: 'Linh hoạt theo mục tiêu · Cập nhật tiến độ mỗi tuần',
        weeklyPace: '2 – 3 buổi/tuần (Chiều hoặc Tối)',
        firstStep: 'Cho bé tham gia kiểm tra phát âm & học thử miễn phí với giáo viên kèm riêng.',
        prefillNote:
          'Phụ huynh quan tâm lớp học 1 kèm 1 hoặc 1 kèm 2 cho bé Tiểu học giúp nắm chắc nền tảng.',
      };
    }
    return {
      courseId: 'tutoring',
      courseName: 'Học 1 Kèm 1 hoặc 1 Kèm 2',
      estimatedDuration: 'Cá nhân hóa 100% theo mục tiêu & lịch bận',
      weeklyPace: 'Linh hoạt 2 – 4 buổi/tuần (Sáng, Chiều, Tối hoặc Cuối tuần)',
      firstStep: 'Trao đổi 15 phút cùng giáo viên để thiết kế giáo án riêng và học thử miễn phí.',
      prefillNote:
        'Quan tâm lớp học 1 kèm 1 hoặc 1 kèm 2 với lịch học linh hoạt và giáo án cá nhân hóa.',
    };
  }

  return {
    courseId: 'school',
    courseName: 'Tiếng Anh Lớp 1 – 12',
    estimatedDuration: 'Xây nền vững trong 1 học kỳ · Đồng hành cả năm học',
    weeklyPace: '3 buổi/tuần · Sĩ số 10–12 học sinh',
    firstStep: 'Kiểm tra kiến thức ngữ pháp & phát âm miễn phí để xếp đúng nhóm trình độ.',
    prefillNote: 'Quan tâm lớp Tiếng Anh Lớp 1–12 giúp cải thiện điểm số và nắm vững ngữ pháp.',
  };
}
