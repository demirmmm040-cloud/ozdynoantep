import { Instagram, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/ekspertizData';

export function QuickSocialDock() {
  return (
    <div
      aria-label="Hızlı iletişim bağlantıları"
      className="fixed bottom-4 right-4 z-30 flex items-center gap-2.5"
    >
      <a
        href={BUSINESS_INFO.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram hesabımızı ziyaret edin (@dynonetoto)"
        className="inline-flex items-center gap-2 h-11 px-3.5 rounded-xl bg-[#141418] hover:bg-[#1E1E24] text-white border border-white/20 shadow-lg text-xs font-semibold transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#F5B700]"
      >
        <Instagram className="w-4 h-4 text-[#F5B700] shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap">Instagram</span>
      </a>

      <a
        href={BUSINESS_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp üzerinden bilgi ve randevu alın"
        className="inline-flex items-center gap-2 h-11 px-4 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-[#052310] shadow-lg text-xs font-bold transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#0B0B0D]"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="whitespace-nowrap">WhatsApp</span>
      </a>
    </div>
  );
}
