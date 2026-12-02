import {
  ArrowRight,
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  BLOG_POSTS,
  BUSINESS_INFO,
  GALLERY_PHOTOS,
  PageId,
  SERVICES,
} from '../data/ekspertizData';
import { KilometreHasarSection } from '../components/KilometreHasarSection';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenBlogPost?: (postId: string) => void;
}

export function HomePage({ onNavigate, onOpenBlogPost }: HomePageProps) {
  const featuredServices = SERVICES.slice(0, 6);
  const previewPhotos = [GALLERY_PHOTOS[1], GALLERY_PHOTOS[4], GALLERY_PHOTOS[3]];
  const previewBlogs = BLOG_POSTS.slice(0, 3);

  return (
    <div>
      {/* 1. HERO SECTION (Obsidian + Gold + Clean Typography) */}
      <section className="bg-[#0B0B0D] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <p className="text-xs sm:text-sm font-medium text-[#F5B700] tracking-wide">
                TSE-HYB Belgeli · Şehitkamil, Gaziantep
              </p>

              <h1
                className="font-display font-bold tracking-tight text-white leading-[1.04]"
                style={{
                  fontSize: 'clamp(2.6rem, 5vw, 4.25rem)',
                  textWrap: 'balance',
                }}
              >
                2. Elde Risk Almayın.{' '}
                <span className="text-[#F5B700] block sm:inline">Gerçeği Net Görün.</span>
              </h1>

              <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-xl">
                Gaziantep’te bağımsız, tarafsız ve bilgisayarlı oto ekspertiz ile
                alacağınız aracın gerçek durumunu dakikalar içinde öğrenin.
              </p>

              {/* Primary & Secondary Actions */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#F5B700] hover:bg-[#DDA300] text-[#0B0B0D] text-sm sm:text-base font-bold transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-white"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>WhatsApp ile Randevu Al</span>
                </a>

                <button
                  type="button"
                  onClick={() => onNavigate('hizmetler')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-white/25 hover:border-[#F5B700] text-white hover:text-[#F5B700] text-sm sm:text-base font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#F5B700]"
                >
                  <span>Hizmetleri İncele</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>

              {/* Clean Direct Contact Strip */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-neutral-300">
                <a
                  href={BUSINESS_INFO.phones[0].href}
                  className="inline-flex items-center gap-2 hover:text-[#F5B700] transition-colors tabular-nums font-medium"
                >
                  <Phone className="w-4 h-4 text-[#F5B700] shrink-0" aria-hidden="true" />
                  <span>0554 885 55 01</span>
                </a>
                <span aria-hidden="true" className="text-neutral-600">
                  ·
                </span>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#F5B700] transition-colors font-medium"
                >
                  <Instagram className="w-4 h-4 text-[#F5B700] shrink-0" aria-hidden="true" />
                  <span>{BUSINESS_INFO.instagramHandle}</span>
                </a>
                <span aria-hidden="true" className="text-neutral-600">
                  ·
                </span>
                <span className="inline-flex items-center gap-1.5 text-neutral-300">
                  <Clock className="w-4 h-4 text-[#F5B700] shrink-0" aria-hidden="true" />
                  <span>Kapanış: 18:30</span>
                </span>
              </div>
            </div>

            {/* Right Visual Frame */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#141418] h-80 sm:h-96 lg:h-full min-h-[380px]">
                <SafeImage
                  src="/assets/gallery/dis-cephe-on.webp"
                  alt="Öz Dyno Net Oto Ekspertiz Gaziantep İstasyonu Dış Görünümü"
                  className="w-full h-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"
                />
                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-black border border-white/20 overflow-hidden shrink-0">
                      <SafeImage
                        src={BUSINESS_INFO.logoSrc}
                        alt="Dyno Net Logo"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Öz Dyno Net Oto Ekspertiz
                      </p>
                      <p className="text-xs text-neutral-300 mt-0.5">
                        Sanayi, 60047. Cd. No:109 · Şehitkamil / Gaziantep
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Trust Strip below hero split */}
        <div className="border-t border-white/10 bg-[#121216]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-[#F5B700]">TSE-HYB Belgeli</p>
                <p className="text-xs sm:text-sm text-neutral-300">
                  Resmi ve imzalı ekspertiz raporu
                </p>
              </div>
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-[#F5B700]">4x4 &amp; 4x2 Dyno</p>
                <p className="text-xs sm:text-sm text-neutral-300">
                  Binek, SUV ve ticari araçlara uyumlu
                </p>
              </div>
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-[#F5B700]">Bağımsız Kontrol</p>
                <p className="text-xs sm:text-sm text-neutral-300">
                  Alıcı ve satıcıya tarafsız sunum
                </p>
              </div>
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-[#F5B700]">Canlı İzleme</p>
                <p className="text-xs sm:text-sm text-neutral-300">
                  Bekleme salonundan şeffaf takip
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES OVERVIEW (Crisp Scannable Cards) */}
      <section className="py-16 lg:py-22 bg-[#F8F8F5] text-[#141416]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-neutral-200">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#9A6F00]">
                Hizmetlerimiz
              </p>
              <h2
                className="font-display font-bold tracking-tight text-[#0B0B0D] text-3xl sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Tek Çatı Altında Eksiksiz Araç Kontrolü
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('hizmetler')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B0B0D] hover:bg-[#232329] text-white text-sm font-semibold transition-colors whitespace-nowrap self-start md:self-auto"
            >
              <span>Tüm Hizmetler ve Paketler</span>
              <ArrowRight className="w-4 h-4 text-[#F5B700]" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => onNavigate('hizmetler')}
                className="text-left rounded-xl bg-white border border-neutral-200 hover:border-[#D69E00] p-6 sm:p-7 flex flex-col justify-between transition-colors group"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-3">
                    <span className="font-display text-2xl font-bold text-[#B88400] tabular-nums">
                      {service.number}.
                    </span>
                    <span className="text-xs font-medium text-neutral-500">
                      {service.category === 'motor' && 'Motor'}
                      {service.category === 'kaporta' && 'Kaporta'}
                      {service.category === 'elektronik' && 'Elektronik'}
                      {service.category === 'mekanik' && 'Mekanik'}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#0B0B0D] group-hover:text-[#9A6F00] transition-colors leading-snug mb-2.5">
                    {service.title}
                  </h3>

                  <p className="text-sm text-neutral-700 leading-relaxed">
                    {service.shortSummary}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-neutral-100 flex items-center justify-between text-xs font-bold text-[#0B0B0D]">
                  <span>Kontrol detayları</span>
                  <ArrowRight
                    className="w-4 h-4 text-[#B88400] transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. KİLOMETRE VE HASAR SORGUSU SECTION */}
      <KilometreHasarSection onNavigate={onNavigate} />

      {/* 4. FACILITY SHOWCASE (Real Cropped Station Photos) */}
      <section className="py-16 lg:py-20 bg-white border-y border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#9A6F00]">
                İstasyonumuzdan Görüntüler
              </p>
              <h2
                className="font-display font-bold tracking-tight text-[#0B0B0D] text-3xl sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Şehitkamil Sanayi’de Modern Test Hatları ve Ferah Bekleme Alanı
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('hakkimizda')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B0B0D] hover:text-[#B88400] transition-colors whitespace-nowrap self-start md:self-auto"
            >
              <span>Tesis ve Galeri Sayfasına Git</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {previewPhotos.map((photo) => (
              <figure
                key={photo.id}
                className="rounded-xl overflow-hidden border border-neutral-200 bg-[#F8F8F5] flex flex-col"
              >
                <div className="aspect-[4/5] bg-[#141418] overflow-hidden">
                  <SafeImage
                    src={photo.src}
                    alt={photo.title}
                    className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-[#0B0B0D]">{photo.title}</h3>
                    <p className="text-sm text-neutral-700 mt-1.5 leading-relaxed">
                      {photo.caption}
                    </p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BLOG & ALIM REHBERİ ÖNE ÇIKANLAR */}
      <section className="py-16 lg:py-20 bg-[#F8F8F5] text-[#141416] border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#9A6F00]">
                Ekspertiz Blogu &amp; Bilgi Merkezi
              </p>
              <h2
                className="font-display font-bold tracking-tight text-[#0B0B0D] text-3xl sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                2. El Araç Almadan Önce Bilmeniz Gerekenler
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4 self-start md:self-auto">
              <button
                type="button"
                onClick={() => onNavigate('rehber')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-800 hover:text-[#B88400] transition-colors whitespace-nowrap"
              >
                <span>Alım Kontrol Listesi</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('blog')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B0B0D] hover:bg-[#232329] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>Tüm Blog Yazıları</span>
                <ArrowRight className="w-4 h-4 text-[#F5B700]" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {previewBlogs.map((post) => (
              <article
                key={post.id}
                className="rounded-xl bg-white border border-neutral-200 hover:border-[#D69E00] overflow-hidden flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="aspect-[16/10] bg-[#141418] overflow-hidden">
                    <SafeImage
                      src={post.image}
                      alt={post.imageAlt}
                      className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5 sm:p-6 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs text-neutral-500">
                      <span className="font-semibold text-[#9A6F00]">{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-[#0B0B0D] leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-sm text-neutral-700 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-neutral-100">
                  <button
                    type="button"
                    onClick={() => {
                      if (onOpenBlogPost) {
                        onOpenBlogPost(post.id);
                      } else {
                        onNavigate('blog');
                      }
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B0B0D] hover:text-[#B88400] transition-colors"
                  >
                    <span>Devamını Oku</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CONVERSION & LOCATION BANNER */}
      <section className="py-16 bg-[#0B0B0D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#151519] border border-white/10 p-8 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#F5B700]">
                Hızlı Randevu &amp; Yol Tarifi
              </p>
              <h2
                className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-white"
                style={{ textWrap: 'balance' }}
              >
                Gelmeden Önce Hemen Randevu Alın
              </h2>
              <p className="text-base text-neutral-300 leading-relaxed max-w-xl">
                Aracınızın sınıfına uygun kontrol kapsamını öğrenmek ve sıra beklemeden
                işlem yaptırmak için bize doğrudan ulaşın.
              </p>
              <div className="flex items-start gap-2.5 text-sm text-neutral-200 pt-1">
                <MapPin className="w-4 h-4 text-[#F5B700] shrink-0 mt-1" aria-hidden="true" />
                <span>{BUSINESS_INFO.address}</span>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#25D366] hover:bg-[#1EBE5D] text-[#052310] text-sm sm:text-base font-bold transition-colors"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>WhatsApp’tan Yazın</span>
              </a>

              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm sm:text-base font-semibold transition-colors"
              >
                <Instagram className="w-5 h-5 text-[#F5B700] shrink-0" aria-hidden="true" />
                <span>Instagram ({BUSINESS_INFO.instagramHandle})</span>
              </a>

              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg bg-[#F5B700] hover:bg-[#DDA300] text-[#0B0B0D] text-sm font-bold transition-colors"
              >
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Google Haritalar Yol Tarifi</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
