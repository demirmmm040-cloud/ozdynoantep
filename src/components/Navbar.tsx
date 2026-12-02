import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BUSINESS_INFO, PageId } from '../data/ekspertizData';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'anasayfa', label: 'Anasayfa' },
  { id: 'hizmetler', label: 'Hizmetler' },
  { id: 'blog', label: 'Blog' },
  { id: 'surec', label: 'Süreç & SSS' },
  { id: 'hakkimizda', label: 'Hakkımızda' },
  { id: 'iletisim', label: 'İletişim' },
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0B0B0D]/95 backdrop-blur-md border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand lockup */}
        <button
          type="button"
          onClick={() => handleNav('anasayfa')}
          className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F5B700] focus-visible:outline-offset-4 rounded"
        >
          <span className="w-10 h-10 bg-black rounded-md overflow-hidden flex items-center justify-center border border-white/10 shrink-0">
            <img
              src={BUSINESS_INFO.logoSrc}
              alt="Öz Dyno Net Oto Ekspertiz Logosu"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </span>
          <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white whitespace-nowrap shrink-0">
            ÖZ <span className="text-[#F5B700]">DYNO NET</span>
          </span>
        </button>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label="Ana menü"
          className="hidden lg:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#F5B700] focus-visible:outline-offset-4 ${
                  isActive
                    ? 'text-[#F5B700] font-semibold'
                    : 'text-neutral-200 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-[#F5B700]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile drawer button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#F5B700] hover:bg-[#DDA300] text-[#0B0B0D] text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp Randevu</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/15 text-neutral-100 hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-[#F5B700]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#121216] border-t border-white/10 px-4 py-4">
          <nav aria-label="Mobil menü" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F5B700]/15 text-[#F5B700] font-semibold'
                      : 'text-neutral-200 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-3 mt-2 border-t border-white/10">
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#F5B700] text-[#0B0B0D] text-sm font-semibold"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp ile Bilgi & Randevu</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
