import { useState } from 'react';
import { Check, Instagram, MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  PACKAGES,
  PageId,
  SERVICES,
  ServiceItem,
} from '../data/ekspertizData';

interface ServicesPageProps {
  onNavigate: (page: PageId) => void;
}

type FilterCategory = 'all' | ServiceItem['category'];

const FILTER_OPTIONS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'Tüm Hizmetler (8)' },
  { id: 'motor', label: 'Motor & Dyno' },
  { id: 'kaporta', label: 'Boya & Kaporta' },
  { id: 'mekanik', label: 'Fren & Alt Takım' },
  { id: 'elektronik', label: 'Elektronik & Beyin' },
];

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('all');

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <div className="bg-[#F8F8F5] text-[#141416]">
      {/* Page Header */}
      <section className="bg-[#0B0B0D] text-white border-b border-white/10 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs sm:text-sm font-medium text-[#F5B700]">
            Öz Dyno Net Oto Ekspertiz · Gaziantep
          </p>
          <h1
            className="font-display font-bold text-4xl sm:text-5xl tracking-tight text-white"
            style={{ textWrap: 'balance' }}
          >
            Ekspertiz Hizmetlerimiz ve Kontrol Kapsamları
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 max-w-3xl leading-relaxed">
            Binek otomobillerden 4x4 SUV ve hafif ticari araçlara kadar tüm testlerimiz TSE-HYB
            standartlarına uygun cihazlarla gerçekleştirilir. Her test kalemi uzmanlarımızca
            ölçülür, kayıt altına alınır ve anlaşılır biçimde size sunulur.
          </p>
        </div>
      </section>

      {/* Filter + Detailed Services Grid */}
      <section className="py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Interactive Segmented Filter */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 bg-white border border-neutral-200 rounded-xl w-fit mb-10">
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeCategory === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setActiveCategory(option.id)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#0B0B0D] text-[#F5B700]'
                      : 'text-neutral-700 hover:bg-neutral-100 hover:text-[#0B0B0D]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredServices.map((service) => (
              <article
                key={service.id}
                className="bg-white rounded-xl border border-neutral-200 p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="font-display text-2xl font-bold text-[#B88400] tabular-nums">
                      {service.number}.
                    </span>
                    <span className="text-xs font-medium text-neutral-500">
                      TSE Standartlı Kontrol
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-[#0B0B0D] mb-2">
                    {service.title}
                  </h2>

                  <p className="text-sm font-medium text-neutral-800 mb-3">
                    {service.shortSummary}
                  </p>

                  <p className="text-sm sm:text-base text-neutral-700 leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <div className="pt-5 border-t border-neutral-100">
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-3">
                    Bu Aşamada Yapılan Kontroller
                  </p>
                  <ul className="space-y-2">
                    {service.checks.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-neutral-800 leading-relaxed"
                      >
                        <Check
                          className="w-4 h-4 text-[#B88400] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Package Scope Comparison (STRICTLY NO PRICES) */}
      <section className="py-16 bg-white border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-10">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#9A6F00]">
              Ekspertiz Paket Kapsamları
            </p>
            <h2
              className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#0B0B0D]"
              style={{ textWrap: 'balance' }}
            >
              İhtiyacınıza Göre Seçebileceğiniz Kontrol Paketleri
            </h2>
            <p className="text-base text-neutral-700 leading-relaxed">
              Aşağıda paketlerimizin içerdiği teknik kontroller yer almaktadır. Araç tipine
              (binek, SUV, 4x4, ticari) göre detaylı bilgi ve randevu için WhatsApp veya telefon
              hattımızdan bize ulaşabilirsiniz.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`rounded-2xl p-7 flex flex-col justify-between border ${
                  pkg.highlighted
                    ? 'bg-[#0B0B0D] text-white border-[#F5B700]'
                    : 'bg-[#F8F8F5] text-[#141416] border-neutral-200'
                }`}
              >
                <div>
                  <p
                    className={`text-xs font-semibold mb-2 ${
                      pkg.highlighted ? 'text-[#F5B700]' : 'text-[#9A6F00]'
                    }`}
                  >
                    {pkg.audience}
                  </p>
                  <h3
                    className={`font-display text-2xl font-bold mb-3 ${
                      pkg.highlighted ? 'text-white' : 'text-[#0B0B0D]'
                    }`}
                  >
                    {pkg.name}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed mb-6 ${
                      pkg.highlighted ? 'text-neutral-300' : 'text-neutral-700'
                    }`}
                  >
                    {pkg.summary}
                  </p>

                  <ul
                    className={`space-y-2.5 pt-5 border-t ${
                      pkg.highlighted ? 'border-white/10' : 'border-neutral-200'
                    }`}
                  >
                    {pkg.includedItems.map((item) => (
                      <li
                        key={item}
                        className={`flex items-start gap-2.5 text-sm leading-snug ${
                          pkg.highlighted ? 'text-neutral-100' : 'text-neutral-800'
                        }`}
                      >
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            pkg.highlighted ? 'text-[#F5B700]' : 'text-[#B88400]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-current/10 flex flex-col gap-2.5">
                  <a
                    href={`${BUSINESS_INFO.whatsappUrl}%20(${encodeURIComponent(pkg.name)})`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-bold transition-colors ${
                      pkg.highlighted
                        ? 'bg-[#F5B700] hover:bg-[#DDA300] text-[#0B0B0D]'
                        : 'bg-[#0B0B0D] hover:bg-[#222228] text-white'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>WhatsApp’tan Bilgi Al</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Direct Contact Bar */}
          <div className="mt-10 rounded-xl bg-[#F8F8F5] border border-neutral-200 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-bold text-[#0B0B0D]">
                Hangi paketin aracınıza uygun olduğundan emin değil misiniz?
              </p>
              <p className="text-sm text-neutral-700">
                Ekibimizi hemen arayın veya Instagram ve WhatsApp üzerinden aracınızın modelini
                paylaşın.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={BUSINESS_INFO.phones[0].href}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-neutral-300 bg-white hover:border-[#0B0B0D] text-[#0B0B0D] text-sm font-semibold tabular-nums transition-colors"
              >
                <Phone className="w-4 h-4 text-[#B88400]" aria-hidden="true" />
                <span>0554 885 55 01</span>
              </a>
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-neutral-300 bg-white hover:border-[#0B0B0D] text-[#0B0B0D] text-sm font-semibold transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#B88400]" aria-hidden="true" />
                <span>@dynonetoto</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('iletisim')}
                className="px-4 py-2.5 rounded-lg bg-[#0B0B0D] text-[#F5B700] text-sm font-semibold hover:bg-[#1E1E24] transition-colors"
              >
                İletişim Sayfası
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
