import { useState } from 'react';
import {
  ArrowRight,
  CheckSquare,
  ClipboardCheck,
  MessageCircle,
  Square,
} from 'lucide-react';
import { BUSINESS_INFO, GUIDE_ITEMS, GuideItem, PageId } from '../data/ekspertizData';

interface GuidePageProps {
  onNavigate: (page: PageId) => void;
}

const BUYER_CHECKLIST = [
  'Ruhsat üzerindeki şasi numarası (VIN) ve motor numarasının araçla eşleştiğini teyit edin.',
  'Satıcıdan güncel veya geçmiş TÜVTÜRK muayene kilometre kayıtlarını isteyin.',
  'Aracın gün ışığında ve kapalı aydınlatmalı ekspertiz alanında boya/kaporta kontrolünü yaptırın.',
  'Yalnızca dış panellere değil şasi, podye, direkler ve bagaj havuzuna baktırın.',
  'OBD cihazıyla motor, ABS, şanzıman ve airbag beyin modüllerini taratın.',
  '4x4 veya binek çekiş tipine uygun dinamometre (Dyno) performans testine sokun.',
  'Motor soğutma suyunda conta kaçak (CO2) testi uygulanmasını talep edin.',
  'Fren sağ-sol dengesi, amortisör tutuşu ve yanal kayma değerlerini ölçtürün.',
  'Aracı hidrolik liftte kaldırtarak alt şasi darbesi ve yağ/sıvı kaçaklarını kontrol ettirin.',
  'Test sonunda teknisyenden sözlü brifing ve TSE-HYB standartlı imzalı yazılı rapor alın.',
];

type TermCategory = 'Tümü' | GuideItem['category'];

const TERM_FILTERS: TermCategory[] = ['Tümü', 'Kaporta', 'Motor', 'Evrak & Hasar'];

export function GuidePage({ onNavigate }: GuidePageProps) {
  const [checkedSteps, setCheckedSteps] = useState<number[]>([]);
  const [termFilter, setTermFilter] = useState<TermCategory>('Tümü');

  const toggleItem = (idx: number) => {
    setCheckedSteps((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const visibleTerms =
    termFilter === 'Tümü'
      ? GUIDE_ITEMS
      : GUIDE_ITEMS.filter((t) => t.category === termFilter);

  return (
    <div className="bg-[#F8F8F5] text-[#141416]">
      {/* Page Header */}
      <section className="bg-[#0B0B0D] text-white border-b border-white/10 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#F5B700]">
            <ClipboardCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>2. El Alım Rehberi &amp; Ekspertiz Terimleri Sözlüğü</span>
          </div>
          <h1
            className="font-display font-bold text-4xl sm:text-5xl tracking-tight text-white"
            style={{ textWrap: 'balance' }}
          >
            Araç Alırken Adım Adım Kontrol Listesi ve Teknik Sözlük
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 max-w-3xl leading-relaxed">
            İkinci el bir otomobil, SUV veya ticari araç alırken gözden kaçırmamanız gereken
            temel noktaları işaretleyebilir, ekspertiz raporlarında geçen teknik terimlerin
            anlamlarını inceleyebilirsiniz.
          </p>
        </div>
      </section>

      {/* Interactive Buyer Checklist */}
      <section className="py-14 sm:py-18 bg-white border-b border-neutral-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#9A6F00]">
                Etkileşimli Kontrol Listesi
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0B0D]">
                Ekspertiz Öncesi ve Sırası 10 Altın Kural
              </h2>
            </div>
            <p className="text-sm font-semibold text-[#0B0B0D] tabular-nums">
              Tamamlanan: {checkedSteps.length} / {BUYER_CHECKLIST.length}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {BUYER_CHECKLIST.map((item, idx) => {
              const isChecked = checkedSteps.includes(idx);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleItem(idx)}
                  className={`text-left p-4 rounded-xl border transition-colors flex items-start gap-3 ${
                    isChecked
                      ? 'bg-[#0B0B0D] text-white border-[#0B0B0D]'
                      : 'bg-[#F8F8F5] text-[#141416] border-neutral-200 hover:border-[#D69E00]'
                  }`}
                >
                  {isChecked ? (
                    <CheckSquare
                      className="w-5 h-5 text-[#F5B700] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <Square
                      className="w-5 h-5 text-neutral-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <span className="text-sm sm:text-base leading-snug">{item}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Glossary of Expertise Terms */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#9A6F00]">
                Teknik Sözlük
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0B0D]">
                Ekspertiz Raporlarında Sık Geçen Terimler
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-neutral-200 rounded-xl w-fit">
              {TERM_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setTermFilter(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    termFilter === cat
                      ? 'bg-[#0B0B0D] text-[#F5B700]'
                      : 'text-neutral-700 hover:bg-neutral-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleTerms.map((term) => (
              <article
                key={term.number}
                className="bg-white rounded-xl border border-neutral-200 p-6 space-y-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-2xl font-bold text-[#B88400] tabular-nums">
                    {term.number}.
                  </span>
                  <span className="text-xs font-medium text-neutral-500">
                    {term.category}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#0B0B0D]">{term.term}</h3>
                <p className="text-sm font-medium text-neutral-800">{term.summary}</p>
                <p className="text-sm text-neutral-700 leading-relaxed pt-2 border-t border-neutral-100">
                  {term.detail}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-[#0B0B0D] text-white p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="space-y-1">
              <p className="text-lg font-bold text-white">
                Kontrol Kapsamlarımızı ve Blog Yazılarımızı İnceleyin
              </p>
              <p className="text-sm text-neutral-300">
                Sorularınız için WhatsApp üzerinden teknisyenlerimize hemen danışabilirsiniz.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#25D366] text-[#052310] text-sm font-bold"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('hizmetler')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F5B700] text-[#0B0B0D] text-sm font-bold"
              >
                <span>Hizmetleri Gör</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
