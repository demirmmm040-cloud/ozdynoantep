import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Instagram,
  MessageCircle,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  GALLERY_PHOTOS,
  GalleryPhoto,
  PageId,
} from '../data/ekspertizData';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

type GalleryFilter = 'all' | GalleryPhoto['category'];

const GALLERY_FILTERS: { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: 'Tüm Fotoğraflar' },
  { id: 'tesis', label: 'Dış Cephe & İstasyon' },
  { id: 'test', label: 'Dyno & Lift Testleri' },
  { id: 'salon', label: 'Bekleme Salonu' },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visiblePhotos =
    filter === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === filter);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex, visiblePhotos.length]);

  const activePhoto = selectedIndex !== null ? visiblePhotos[selectedIndex] : null;

  return (
    <div className="bg-[#F8F8F5] text-[#141416]">
      {/* Page Header */}
      <section className="bg-[#0B0B0D] text-white border-b border-white/10 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs sm:text-sm font-medium text-[#F5B700]">
            Kurumsal · Dürüst, Bağımsız ve TSE Belgeli Hizmet
          </p>
          <h1
            className="font-display font-bold text-4xl sm:text-5xl tracking-tight text-white"
            style={{ textWrap: 'balance' }}
          >
            Öz Dyno Net Oto Ekspertiz Hakkında
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 max-w-3xl leading-relaxed">
            Gaziantep Şehitkamil Sanayi bölgesinde faaliyet gösteren istasyonumuzda ikinci el
            araç alım satım süreçlerini şansa bırakmıyor, bağımsız teknik raporlarla hem
            alıcının hem satıcının hakkını koruyoruz.
          </p>
        </div>
      </section>

      {/* Corporate Values & Story */}
      <section className="py-14 sm:py-18 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 space-y-6 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#9A6F00]">
              <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>TSE-HYB Hizmet Yeterlilik Belgeli İstasyon</span>
            </div>

            <h2
              className="font-display font-bold text-3xl sm:text-4xl text-[#0B0B0D] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              “2. Elde Risk Almayın” İlkesiyle Tarafsız Teknik İnceleme
            </h2>

            <div className="space-y-4 text-base text-neutral-700 leading-relaxed">
              <p>
                Öz Dyno Net Oto Ekspertiz, araç alım satımında güven sorununu ortadan kaldırmak
                için kurulmuş bağımsız bir araç muayene ve ekspertiz merkezidir. Hiçbir galeri
                veya al-sat organizasyonuyla ticari bağımız bulunmaz; tek önceliğimiz aracın
                gerçek durumunu eksiksiz ortaya koymaktır.
              </p>
              <p>
                İstasyonumuzda binek otomobillerin yanı sıra 4x4 SUV araçlar ve hafif ticari
                araçlar (minibüs, panelvan, kamyonet) için uygun dinamometre tamburları, fren ve
                süspansiyon hatları ile yüksek kapasiteli hidrolik liftler yer almaktadır.
              </p>
              <p>
                Misafirlerimiz cam bölmeli bekleme salonumuzda otururken kendi araçlarının
                kontrollerini başından sonuna kadar şeffaf biçimde izleyebilir, işlem sonunda
                teknisyenimizden birebir sözlü açıklama alabilirler.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0B0B0D] hover:bg-[#1E1E24] text-[#F5B700] text-sm font-bold transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp ile İletişime Geç</span>
              </a>
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-neutral-300 bg-white hover:border-[#0B0B0D] text-[#0B0B0D] text-sm font-semibold transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#B88400] shrink-0" aria-hidden="true" />
                <span>Instagram’da Bizi Takip Edin</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="rounded-xl overflow-hidden border border-neutral-200 bg-[#141418] aspect-[3/4]">
              <SafeImage
                src="/assets/gallery/dyno-audi-teknisyen.webp"
                alt="Öz Dyno Net teknisyenleri araç motor ve kaporta kontrolü yaparken"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden border border-neutral-200 bg-[#141418] aspect-[3/4]">
              <SafeImage
                src="/assets/gallery/bekleme-salonu.webp"
                alt="Öz Dyno Net TSE-HYB Belgeli Müşteri Bekleme Salonu"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Full Station Gallery */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#9A6F00]">
                Tesisimizden Gerçek Kareler
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0B0D]">
                İstasyon ve Test Alanı Galerisi
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-neutral-200 rounded-xl">
              {GALLERY_FILTERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setFilter(item.id);
                    setSelectedIndex(null);
                  }}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    filter === item.id
                      ? 'bg-[#0B0B0D] text-[#F5B700]'
                      : 'text-neutral-700 hover:bg-neutral-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visiblePhotos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="group text-left rounded-xl overflow-hidden bg-white border border-neutral-200 hover:border-[#D69E00] transition-colors flex flex-col focus-visible:outline-2 focus-visible:outline-[#F5B700]"
              >
                <div className="w-full aspect-[4/3] bg-[#141418] overflow-hidden">
                  <SafeImage
                    src={photo.src}
                    alt={photo.title}
                    className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 space-y-1.5">
                  <h3 className="text-base font-bold text-[#0B0B0D] group-hover:text-[#9A6F00] transition-colors">
                    {photo.title}
                  </h3>
                  <p className="text-sm text-neutral-700 leading-relaxed">{photo.caption}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => onNavigate('iletisim')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0B0B0D] hover:bg-[#1E1E24] text-white text-sm font-semibold transition-colors"
            >
              <span>İstasyonumuza Uğrayın · Yol Tarifi Alın</span>
            </button>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-[#121216] border border-white/15 rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <div>
                <p className="text-sm font-bold text-white">{activePhoto.title}</p>
                <p className="text-xs text-neutral-400">
                  {selectedIndex + 1} / {visiblePhotos.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Görseli kapat"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-black flex items-center justify-center max-h-[72vh]">
              <SafeImage
                src={activePhoto.src}
                alt={activePhoto.title}
                className="max-h-[72vh] w-auto object-contain"
              />

              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Önceki fotoğraf"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + visiblePhotos.length) % visiblePhotos.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white border border-white/20 flex items-center justify-center"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Sonraki fotoğraf"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % visiblePhotos.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white border border-white/20 flex items-center justify-center"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 bg-[#121216] border-t border-white/10">
              <p className="text-sm text-neutral-300 leading-relaxed">{activePhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
