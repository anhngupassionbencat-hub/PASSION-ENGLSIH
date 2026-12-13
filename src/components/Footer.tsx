import { CENTER_INFO } from '../data/centerData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-slate-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-100">
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3">
              <img
                src={CENTER_INFO.logoSrc}
                alt="Logo Anh Ngữ Passion — Education for Development"
                referrerPolicy="no-referrer"
                className="h-20 w-auto object-contain"
              />
            </a>
            <p className="text-sm text-slate-600 mt-3 max-w-[42ch] leading-relaxed">
              {CENTER_INFO.fullName}. Phương châm {CENTER_INFO.slogan} — đào tạo Tiếng Anh Lớp
              1–12, Học 1 kèm 1 hoặc 1 kèm 2 và Luyện Thi IELTS.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-slate-900 mb-3">Điều hướng</p>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <a href="#chuong-trinh" className="hover:text-green-700 transition-colors">
                  Chương trình học
                </a>
              </li>
              <li>
                <a href="#phuong-phap" className="hover:text-green-700 transition-colors">
                  Phương pháp đào tạo
                </a>
              </li>
              <li>
                <a href="#danh-gia" className="hover:text-green-700 transition-colors">
                  Đánh giá học viên
                </a>
              </li>
              <li>
                <a href="#ban-do" className="hover:text-green-700 transition-colors">
                  Bản đồ & Chỉ đường
                </a>
              </li>
              <li>
                <a href="#dang-ky" className="hover:text-green-700 transition-colors">
                  Đăng ký kiểm tra trình độ
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-slate-900 mb-3">Cơ sở Long Nguyên</p>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>{CENTER_INFO.addressPrimary}</li>
              <li className="text-xs text-slate-500">{CENTER_INFO.addressPlusCode}</li>
              <li>
                Hotline:{' '}
                <a
                  href={CENTER_INFO.phoneHref}
                  className="font-semibold text-green-700 hover:text-green-800 tabular-nums"
                >
                  {CENTER_INFO.phoneDisplay}
                </a>
              </li>
              <li>Giờ mở cửa: {CENTER_INFO.hoursShort}</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            © {currentYear} {CENTER_INFO.fullName}. {CENTER_INFO.tagline}.
          </p>
          <p className="tabular-nums">
            Đánh giá {CENTER_INFO.googleRating} ★ ({CENTER_INFO.googleReviewCount} nhận xét trên
            Google)
          </p>
        </div>
      </div>
    </footer>
  );
}
