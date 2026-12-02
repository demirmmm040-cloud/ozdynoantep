import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Instagram,
  MessageCircle,
} from 'lucide-react';
import {
  BLOG_POSTS,
  BUSINESS_INFO,
  BlogPost,
  PageId,
} from '../data/ekspertizData';
import { SafeImage } from '../components/SafeImage';

interface BlogPageProps {
  onNavigate: (page: PageId) => void;
  initialPostId?: string | null;
}

type BlogCategory = 'Tümü' | BlogPost['category'];

const BLOG_CATEGORIES: BlogCategory[] = [
  'Tümü',
  'Güvenlik & Sorgu',
  'Kaporta & Boya',
  'Motor & Mekanik',
  'Ekspertiz Rehberi',
];

export function BlogPage({ onNavigate, initialPostId = null }: BlogPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>('Tümü');
  const [activePostId, setActivePostId] = useState<string | null>(initialPostId);

  const activePost = BLOG_POSTS.find((post) => post.id === activePostId) ?? null;

  const filteredPosts =
    selectedCategory === 'Tümü'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === selectedCategory);

  if (activePost) {
    const relatedPosts = BLOG_POSTS.filter((p) => p.id !== activePost.id).slice(0, 2);

    return (
      <div className="bg-[#F8F8F5] text-[#141416]">
        {/* Article Header */}
        <section className="bg-[#0B0B0D] text-white border-b border-white/10 py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <button
              type="button"
              onClick={() => {
                setActivePostId(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5B700] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Tüm Blog Yazılarına Dön</span>
            </button>

            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-neutral-300">
              <span className="text-[#F5B700] font-semibold">{activePost.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activePost.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>{activePost.date}</span>
            </div>

            <h1
              className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-white leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              {activePost.title}
            </h1>

            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
              {activePost.excerpt}
            </p>
          </div>
        </section>

        {/* Article Body */}
        <article className="py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="rounded-2xl overflow-hidden border border-neutral-200 bg-[#141418] aspect-[16/9]">
              <SafeImage
                src={activePost.image}
                alt={activePost.imageAlt}
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="bg-white rounded-2xl border border-neutral-200 p-6 sm:p-10 space-y-8">
              {activePost.sections.map((sec, idx) => (
                <section key={sec.heading} className="space-y-2.5">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B0B0D]">
                    0{idx + 1}. {sec.heading}
                  </h2>
                  <p className="text-base text-neutral-800 leading-relaxed">{sec.body}</p>
                </section>
              ))}

              <div className="pt-6 border-t border-neutral-200">
                <h3 className="text-base font-bold text-[#0B0B0D] mb-4">
                  Öne Çıkan Teknik Çıkarımlar
                </h3>
                <ul className="space-y-2.5">
                  {activePost.takeaways.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-neutral-800"
                    >
                      <Check
                        className="w-4 h-4 text-[#B88400] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Call to Action inside Article */}
            <div className="rounded-2xl bg-[#0B0B0D] text-white p-7 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div className="space-y-1">
                <p className="text-lg font-bold text-white">
                  Aracınızı Gaziantep’te Güvenle Kontrol Ettirin
                </p>
                <p className="text-sm text-neutral-300">
                  İstasyonumuz hakkında bilgi ve randevu için WhatsApp veya Instagram
                  üzerinden hemen ulaşın.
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
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 border border-white/15 text-white text-sm font-semibold"
                >
                  <Instagram className="w-4 h-4 text-[#F5B700] shrink-0" aria-hidden="true" />
                  <span>{BUSINESS_INFO.instagramHandle}</span>
                </a>
              </div>
            </div>

            {/* Related Articles */}
            <div className="pt-4 space-y-5">
              <h3 className="font-display text-2xl font-bold text-[#0B0B0D]">
                Diğer Rehber Yazıları
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {relatedPosts.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => {
                      setActivePostId(rel.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-left rounded-xl bg-white border border-neutral-200 hover:border-[#D69E00] p-6 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs text-neutral-500 mb-2">
                        <span className="font-semibold text-[#9A6F00]">{rel.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{rel.readTime}</span>
                      </div>
                      <h4 className="text-base font-bold text-[#0B0B0D] mb-2">{rel.title}</h4>
                      <p className="text-sm text-neutral-700 line-clamp-2">{rel.excerpt}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B0B0D] mt-4">
                      <span>Yazıyı Oku</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#B88400]" aria-hidden="true" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F8F5] text-[#141416]">
      {/* Page Header */}
      <section className="bg-[#0B0B0D] text-white border-b border-white/10 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#F5B700]">
            <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Öz Dyno Net Bilgi Merkezi · Oto Ekspertiz Blogu</span>
          </div>
          <h1
            className="font-display font-bold text-4xl sm:text-5xl tracking-tight text-white"
            style={{ textWrap: 'balance' }}
          >
            2. El Araç Alım Rehberi ve Teknik Blog Yazıları
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 max-w-3xl leading-relaxed">
            Araç satın almadan önce dikkat etmeniz gereken kaporta, boya, dyno motor
            performansı, kilometre tespiti ve hasar sorgulama konularında uzman
            ekibimizin hazırladığı sade ve anlaşılır rehberler.
          </p>
        </div>
      </section>

      {/* Filter + Articles Grid */}
      <section className="py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-neutral-200 rounded-xl w-fit">
              {BLOG_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    selectedCategory === category
                      ? 'bg-[#0B0B0D] text-[#F5B700]'
                      : 'text-neutral-700 hover:bg-neutral-100'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('rehber')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-neutral-300 bg-white hover:border-[#0B0B0D] text-sm font-semibold text-[#0B0B0D] transition-colors w-fit"
            >
              <span>Kontrol Listesi &amp; Terimler Sözlüğü</span>
              <ArrowRight className="w-4 h-4 text-[#B88400]" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="rounded-2xl bg-white border border-neutral-200 hover:border-[#D69E00] overflow-hidden flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="aspect-[16/10] bg-[#141418] overflow-hidden">
                    <SafeImage
                      src={post.image}
                      alt={post.imageAlt}
                      className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 sm:p-7 space-y-3">
                    <div className="flex items-center gap-2 text-xs text-neutral-500">
                      <span className="font-semibold text-[#9A6F00]">{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTime}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.date}</span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-bold text-[#0B0B0D] leading-snug">
                      {post.title}
                    </h2>

                    <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-neutral-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      setActivePostId(post.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#0B0B0D] hover:text-[#B88400] transition-colors"
                  >
                    <span>Makaleyi Oku</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span className="text-xs text-neutral-500">Öz Dyno Net Teknik Ekip</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
