import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CENTER_INFO } from '../data/centerData';

interface NavbarProps {
  onRegisterClick: () => void;
}

const NAV_LINKS = [
  { href: '#chuong-trinh', label: 'Chương trình' },
  { href: '#phuong-phap', label: 'Phương pháp' },
  { href: '#danh-gia', label: 'Đánh giá' },
  { href: '#dang-ky', label: 'Liên hệ' },
];

export function Navbar({ onRegisterClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileRegister = () => {
    setMobileOpen(false);
    onRegisterClick();
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Official logo + single-line brand wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <span className="w-11 h-11 rounded-xl overflow-hidden flex items-center justify-center bg-white shrink-0">
            <img
              src={CENTER_INFO.logoSrc}
              alt="Logo Anh Ngữ Passion"
              referrerPolicy="no-referrer"
              className="w-11 h-11 object-contain scale-[1.35]"
            />
          </span>
          <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-slate-900">
            Anh Ngữ <span className="text-green-700">Passion</span>
          </span>
        </a>

        {/* Zone 2: 4 concise single-line text links */}
        <nav aria-label="Điều hướng chính" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 hover:text-green-800 transition-colors duration-150 whitespace-nowrap shrink-0 relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-green-600 hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (+ mobile menu toggle on small screens) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onRegisterClick}
            className="hidden sm:inline-flex items-center justify-center min-h-[40px] px-5 py-2.5 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 active:scale-[0.98] rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Đăng ký học thử
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu điều hướng'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 text-slate-700 hover:bg-green-50 hover:text-green-800 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4">
          <nav aria-label="Điều hướng di động" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] flex items-center px-3 rounded-lg text-base font-medium text-slate-700 hover:bg-green-50 hover:text-green-800 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={handleMobileRegister}
                className="w-full min-h-[44px] px-5 py-3 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 rounded-xl transition-colors cursor-pointer"
              >
                Đăng ký học thử miễn phí
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
