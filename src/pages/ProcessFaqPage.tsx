import { useState } from 'react';
import { ChevronDown, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, FAQS, PROCESS_STEPS, PageId } from '../data/ekspertizData';

interface ProcessFaqPageProps {
  onNavigate: (page: PageId) => void;
}

export function ProcessFaqPage({ onNavigate }: ProcessFaqPageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="bg-[#F8F8F5] text-[#141416]">
      {/* Page Header */}
      <section className="bg-[#0B0B0D] text-white border-b border-white/10 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs sm:text-sm font-medium text-[#F5B700]">
            Adım Adım Şeffaf Kontrol
          </p>
          <h1
            className="font-display font-bold text-4xl sm:text-5xl tracking-tight text-white"
            style={{ textWrap: 'balance' }}
          >
            Ekspertiz Süreci Nasıl İşler ve Sıkça Sorulan Sorular
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 max-w-3xl leading-relaxed">
            Aracınız istasyonumuza girdiği andan yazılı raporunuzu teslim aldığınız ana kadar
            geçen tüm aşamaları önceden görün. Aklınıza takılan tüm sorular için hızlı
            cevaplarımızı inceleyin.
          </p>
        </div>
      </section>

      {/* 6-Step Process */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-10">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#9A6F00]">
              İstasyon İş Akışı
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0B0D]">
              6 Adımda Profesyonel Oto Ekspertiz
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="bg-white rounded-xl border border-neutral-200 p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-display text-3xl font-bold text-[#B88400] tabular-nums">
                      {step.number}.
                    </span>
                    <span className="text-xs font-medium text-neutral-500 tabular-nums">
                      {step.duration}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#0B0B0D] mb-2.5">{step.title}</h3>
                  <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-16 bg-white border-t border-neutral-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 mb-10">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#9A6F00]">
              Merak Edilenler
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0B0D]">
              Sıkça Sorulan Sorular
            </h2>
          </div>

          <div className="divide-y divide-neutral-200 border-y border-neutral-200">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-[#F5B700]"
                  >
                    <span className="text-base sm:text-lg font-semibold text-[#0B0B0D]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-neutral-600 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#B88400]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm sm:text-base text-neutral-700 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-10 rounded-xl bg-[#0B0B0D] text-white p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="space-y-1">
              <p className="text-base font-bold text-white">
                Farklı bir sorunuz veya özel aracınız için randevu talebiniz mi var?
              </p>
              <p className="text-sm text-neutral-300">
                WhatsApp üzerinden mesaj gönderin veya doğrudan istasyonumuzu arayın.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#1EBE5D] text-[#052310] text-sm font-bold transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('iletisim')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F5B700] hover:bg-[#DDA300] text-[#0B0B0D] text-sm font-bold transition-colors"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>İletişime Geç</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
