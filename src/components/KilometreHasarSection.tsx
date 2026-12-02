import { motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowRight,
  FileWarning,
  Gauge,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { BUSINESS_INFO, PageId } from '../data/ekspertizData';

interface KilometreHasarSectionProps {
  onNavigate?: (page: PageId) => void;
}

const STATS = [
  {
    id: 'agir-hasar',
    value: '2 Milyon+',
    label: 'Ağır Hasar Kayıtlı Araç',
    description:
      "Türkiye'de 2 milyonun üstünde ağır hasar kayıtlı aracın aktif olarak trafikte olduğu biliniyor.",
    icon: AlertTriangle,
  },
  {
    id: 'pert-kayitli',
    value: "500'de 1",
    label: 'Pert Kayıtlı Araç Tespiti',
    description:
      'Raporladığımız her 500 araçtan 1 tanesinin ise pert kayıtlı olduğu ekspertiz sürecinde ortaya çıktı.',
    icon: FileWarning,
  },
  {
    id: 'kilometre-dusurulmus',
    value: "1000'de 1",
    label: 'Kilometresi Düşürülmüş Araç',
    description:
      'Ekspertizini yaptığımız her 1000 araçtan 1 tanesinde kilometre müdahalesi tespit edildi.',
    icon: Gauge,
  },
];

export function KilometreHasarSection({ onNavigate }: KilometreHasarSectionProps) {
  return (
    <section
      aria-labelledby="kilometre-hasar-heading"
      className="bg-[#0B0B0D] text-white py-16 lg:py-22 border-y border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl space-y-4 mb-12"
        >
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#F5B700] tracking-wide">
            <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>TSE Standartlarında Detaylı Geçmiş &amp; Veri İncelemesi</span>
          </div>

          <h2
            id="kilometre-hasar-heading"
            className="font-display font-bold tracking-tight text-white leading-[1.08]"
            style={{
              fontSize: 'clamp(2.1rem, 3.8vw, 3.25rem)',
              textWrap: 'balance',
            }}
          >
            Kilometre ve Hasar Sorgusu
          </h2>

          <div className="space-y-3 text-base sm:text-lg text-neutral-300 leading-relaxed pt-1">
            <p>
              Türkiye&apos;de 2 milyonun üstünde ağır hasar kayıtlı aracın trafikte olduğu
              biliniyor. Raporladığımız her 500 araçtan 1 tanesi ise pert kayıtlı araçlardı.
            </p>
            <p>
              Ekspertizini yaptığımız her 1000 araçtan 1 tanesi kilometresi düşürülmüş
              araçlardı.
            </p>
          </div>
        </motion.div>

        {/* 3 Separate Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STATS.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.article
                key={stat.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-2xl bg-[#151519] border border-white/10 hover:border-[#F5B700]/60 p-6 sm:p-8 flex flex-col justify-between transition-colors duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#F5B700]/12 border border-[#F5B700]/30 flex items-center justify-center text-[#F5B700] shrink-0">
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-medium text-neutral-400">
                      Saha İstatistiği
                    </span>
                  </div>

                  <p className="font-display font-bold text-4xl sm:text-5xl text-[#F5B700] tracking-tight tabular-nums leading-none mb-3">
                    {stat.value}
                  </p>

                  <h3 className="text-lg font-bold text-white mb-2.5">{stat.label}</h3>

                  <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                    {stat.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Assurance & Action */}
        <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <p className="text-sm sm:text-base text-neutral-300 max-w-2xl leading-relaxed">
            Öz Dyno Net Oto Ekspertiz’de OBD beyin taraması, şasi/podye incelemesi ve
            fiziki yıpranma kontrolleri birlikte değerlendirilerek sürpriz risklerin önüne
            geçilir.
          </p>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#F5B700] hover:bg-[#DDA300] text-[#0B0B0D] text-sm font-bold transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Randevu ve Bilgi Al</span>
            </a>
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('rehber')}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-white/20 hover:border-[#F5B700] text-white hover:text-[#F5B700] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>Alım Rehberini İncele</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
