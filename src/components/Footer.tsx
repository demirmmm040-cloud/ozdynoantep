import { Instagram, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO, PageId } from '../data/ekspertizData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0B0B0D] text-neutral-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand & TSE Trust */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-black border border-white/15 overflow-hidden shrink-0">
                <img
                  src={BUSINESS_INFO.logoSrc}
                  alt="Öz Dyno Net Oto Ekspertiz"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="font-display text-xl font-bold text-white tracking-tight">
                  ÖZ <span className="text-[#F5B700]">DYNO NET</span>
                </p>
                <p className="text-xs text-neutral-400">Oto Ekspertiz Merkezi</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-neutral-300">
              {BUSINESS_INFO.motto}
            </p>
            <div className="flex items-center gap-2 text-xs font-medium text-[#F5B700]">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>TSE-HYB Belgeli Oto Ekspertiz · Şehitkamil</span>
            </div>
          </div>

          {/* Column 2: Pages */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Sayfalar</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('anasayfa')}
                  className="text-neutral-300 hover:text-[#F5B700] transition-colors"
                >
                  Anasayfa
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('hizmetler')}
                  className="text-neutral-300 hover:text-[#F5B700] transition-colors"
                >
                  Ekspertiz Hizmetlerimiz
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('blog')}
                  className="text-neutral-300 hover:text-[#F5B700] transition-colors"
                >
                  Oto Ekspertiz Blogu
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('rehber')}
                  className="text-neutral-300 hover:text-[#F5B700] transition-colors"
                >
                  2. El Alım Rehberi &amp; Sözlük
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('hakkimizda')}
                  className="text-neutral-300 hover:text-[#F5B700] transition-colors"
                >
                  Kurumsal &amp; Tesisimiz
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('surec')}
                  className="text-neutral-300 hover:text-[#F5B700] transition-colors"
                >
                  Ekspertiz Süreci & SSS
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('iletisim')}
                  className="text-neutral-300 hover:text-[#F5B700] transition-colors"
                >
                  İletişim & Yol Tarifi
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Phones & Hours */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">İletişim Numaraları</h3>
            <ul className="space-y-2.5 text-sm">
              {BUSINESS_INFO.phones.map((phone) => (
                <li key={phone.display}>
                  <a
                    href={phone.href}
                    className="inline-flex items-center gap-2 text-neutral-200 hover:text-[#F5B700] transition-colors tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#F5B700] shrink-0" aria-hidden="true" />
                    <span>{phone.display}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-5 pt-4 border-t border-white/10 text-xs text-neutral-400 space-y-1">
              <p className="text-neutral-200 font-medium">Çalışma Saatleri</p>
              <p>Hafta İçi ve Cumartesi · 08:30 – 18:30</p>
            </div>
          </div>

          {/* Column 4: Address & Socials */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white">Adres & Sosyal Medya</h3>
            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2 text-sm text-neutral-300 hover:text-[#F5B700] transition-colors leading-relaxed"
            >
              <MapPin className="w-4 h-4 text-[#F5B700] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{BUSINESS_INFO.address}</span>
            </a>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#25D366] hover:bg-[#1EBE5D] text-[#072613] text-xs font-bold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/15 text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <Instagram className="w-4 h-4 text-[#F5B700] shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <p>© {new Date().getFullYear()} Öz Dyno Net Oto Ekspertiz. Tüm hakları saklıdır.</p>
          <p>Sanayi, 60047. Cd. No:109 · Şehitkamil / Gaziantep</p>
        </div>
      </div>
    </footer>
  );
}
