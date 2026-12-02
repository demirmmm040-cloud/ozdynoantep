import { FormEvent, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BUSINESS_INFO, PACKAGES } from '../data/ekspertizData';

export function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [packageChoice, setPackageChoice] = useState(PACKAGES[1].name);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [generatedWhatsappUrl, setGeneratedWhatsappUrl] = useState(BUSINESS_INFO.whatsappUrl);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\s+/g, '');
    if (fullName.trim().length < 2) {
      setErrorMsg('Lütfen adınızı ve soyadınızı girin.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setErrorMsg('Lütfen geçerli bir telefon numarası girin (ör. 05XX XXX XX XX).');
      return;
    }
    if (vehicle.trim().length < 2) {
      setErrorMsg('Lütfen araç marka ve model bilgisini girin.');
      return;
    }

    const messageText = `Merhaba Öz Dyno Net Oto Ekspertiz,%0A• Ad Soyad: ${encodeURIComponent(
      fullName.trim()
    )}%0A• Telefon: ${encodeURIComponent(phone.trim())}%0A• Araç: ${encodeURIComponent(
      vehicle.trim()
    )}%0A• İlgilenilen Kapsam: ${encodeURIComponent(packageChoice)}${
      notes.trim() ? `%0A• Not: ${encodeURIComponent(notes.trim())}` : ''
    }`;

    setErrorMsg('');
    setGeneratedWhatsappUrl(`https://wa.me/905548855501?text=${messageText}`);
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F8F8F5] text-[#141416]">
      {/* Page Header */}
      <section className="bg-[#0B0B0D] text-white border-b border-white/10 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs sm:text-sm font-medium text-[#F5B700]">
            Şehitkamil / Gaziantep · Sanayi 60047. Cadde
          </p>
          <h1
            className="font-display font-bold text-4xl sm:text-5xl tracking-tight text-white"
            style={{ textWrap: 'balance' }}
          >
            İletişim, Randevu ve Yol Tarifi
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 max-w-3xl leading-relaxed">
            Ekspertiz randevusu oluşturmak, araç segmentinize uygun paket içeriğini öğrenmek
            veya istasyonumuza kolayca ulaşmak için telefon, WhatsApp ve Instagram
            kanallarımızdan bize ulaşabilirsiniz.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Contact Cards & Map */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white rounded-2xl border border-neutral-200 p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#0B0B0D]">
                  Telefon ve Hızlı Bağlantılar
                </h2>
                <p className="text-sm text-neutral-600 mt-1">
                  Numaralara dokunarak doğrudan arama yapabilir veya WhatsApp sohbeti
                  başlatabilirsiniz.
                </p>
              </div>

              <div className="space-y-3">
                {BUSINESS_INFO.phones.map((item) => (
                  <div
                    key={item.display}
                    className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-[#F8F8F5] border border-neutral-200"
                  >
                    <div>
                      <p className="text-xs font-medium text-neutral-500">{item.label}</p>
                      <p className="text-lg font-bold text-[#0B0B0D] tabular-nums">
                        {item.display}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={item.href}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0B0B0D] hover:bg-[#1E1E24] text-white text-xs font-semibold transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#F5B700]" aria-hidden="true" />
                        <span>Ara</span>
                      </a>
                      <a
                        href={`https://wa.me/${item.whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#25D366] hover:bg-[#1EBE5D] text-[#052310] text-xs font-bold transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* Instagram + Google Maps */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#0B0B0D] hover:bg-[#1D1D22] text-white text-sm font-semibold transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#F5B700] shrink-0" aria-hidden="true" />
                  <span>Instagram: {BUSINESS_INFO.instagramHandle}</span>
                </a>
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#F5B700] hover:bg-[#DDA300] text-[#0B0B0D] text-sm font-bold transition-colors"
                >
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Google Haritalarda Aç</span>
                </a>
              </div>

              {/* Address & Working Hours */}
              <div className="pt-5 border-t border-neutral-200 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0B0B0D]">
                    <MapPin className="w-4 h-4 text-[#B88400]" aria-hidden="true" />
                    <span>Açık Adres</span>
                  </div>
                  <p className="text-sm text-neutral-700 leading-relaxed">
                    {BUSINESS_INFO.address}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0B0B0D]">
                    <Clock className="w-4 h-4 text-[#B88400]" aria-hidden="true" />
                    <span>Çalışma Saatleri</span>
                  </div>
                  <ul className="space-y-1 text-sm text-neutral-700">
                    {BUSINESS_INFO.hoursDetail.map((row) => (
                      <li key={row.days} className="flex justify-between gap-3">
                        <span>{row.days}</span>
                        <span className="font-semibold text-[#0B0B0D] tabular-nums">
                          {row.time}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Embedded Map */}
            <div className="bg-white rounded-2xl border border-neutral-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-neutral-200 flex items-center justify-between gap-4">
                <p className="text-sm font-bold text-[#0B0B0D]">
                  Öz Dyno Net Oto Ekspertiz Konumu
                </p>
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#9A6F00] hover:underline"
                >
                  Yol Tarifi Al
                </a>
              </div>
              <div className="w-full h-72 bg-neutral-100">
                <iframe
                  title="Öz Dyno Net Oto Ekspertiz Haritası"
                  src={BUSINESS_INFO.mapsEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Appointment / WhatsApp Form */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-2xl border border-neutral-200 p-6 sm:p-8">
              <div className="space-y-2 mb-6">
                <p className="text-xs font-semibold tracking-wider uppercase text-[#9A6F00]">
                  Ön Bilgi &amp; Randevu Talebi
                </p>
                <h2 className="font-display text-3xl font-bold text-[#0B0B0D]">
                  WhatsApp Üzerinden Hızlı Randevu Oluşturun
                </h2>
                <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                  Bilgilerinizi doldurduğunuzda mesajınız hazır şekilde WhatsApp hattımıza
                  aktarılır; paket ve uygun saat bilgisini dakikalar içinde paylaşırız.
                </p>
              </div>

              {submitted ? (
                <div className="rounded-xl bg-[#F8F8F5] border border-neutral-200 p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-[#1EBE5D] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-lg font-bold text-[#0B0B0D]">
                        Talebiniz Hazırlandı
                      </h3>
                      <p className="text-sm text-neutral-700 mt-1 leading-relaxed">
                        Aşağıdaki WhatsApp düğmesine tıklayarak araç ve iletişim bilgilerinizin
                        yer aldığı mesajı tek dokunuşla gönderebilir veya{' '}
                        <strong>0554 885 55 01</strong> numarasından bizi arayabilirsiniz.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={generatedWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#1EBE5D] text-[#052310] text-sm font-bold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>WhatsApp ile Mesajı Gönder</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFullName('');
                        setPhone('');
                        setVehicle('');
                        setNotes('');
                      }}
                      className="px-4 py-2.5 rounded-lg border border-neutral-300 text-sm font-semibold text-neutral-700 hover:bg-neutral-100"
                    >
                      Yeni Talep Oluştur
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {errorMsg && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800 font-medium"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-[#0B0B0D] mb-1.5"
                    >
                      Adınız Soyadınız
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Örn. Mehmet Yılmaz"
                      className="w-full px-4 py-3 rounded-lg border border-neutral-300 bg-[#F8F8F5] text-[#0B0B0D] text-sm sm:text-base focus:outline-none focus:border-[#0B0B0D] focus:bg-white transition-colors"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-semibold text-[#0B0B0D] mb-1.5"
                    >
                      Telefon Numaranız
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Örn. 05XX XXX XX XX"
                      className="w-full px-4 py-3 rounded-lg border border-neutral-300 bg-[#F8F8F5] text-[#0B0B0D] text-sm sm:text-base tabular-nums focus:outline-none focus:border-[#0B0B0D] focus:bg-white transition-colors"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-vehicle"
                      className="block text-sm font-semibold text-[#0B0B0D] mb-1.5"
                    >
                      Araç Marka, Model ve Yılı
                    </label>
                    <input
                      id="contact-vehicle"
                      type="text"
                      value={vehicle}
                      onChange={(e) => setVehicle(e.target.value)}
                      placeholder="Örn. 2019 Volkswagen Passat 1.6 TDI"
                      className="w-full px-4 py-3 rounded-lg border border-neutral-300 bg-[#F8F8F5] text-[#0B0B0D] text-sm sm:text-base focus:outline-none focus:border-[#0B0B0D] focus:bg-white transition-colors"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-package"
                      className="block text-sm font-semibold text-[#0B0B0D] mb-1.5"
                    >
                      İlgilendiğiniz Ekspertiz Kapsamı
                    </label>
                    <select
                      id="contact-package"
                      value={packageChoice}
                      onChange={(e) => setPackageChoice(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-neutral-300 bg-[#F8F8F5] text-[#0B0B0D] text-sm sm:text-base focus:outline-none focus:border-[#0B0B0D] focus:bg-white transition-colors"
                    >
                      {PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.name}>
                          {pkg.name}
                        </option>
                      ))}
                      <option value="Sadece Boya Kaporta veya Tekli Test">
                        Sadece Boya Kaporta veya Tekli Test
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-notes"
                      className="block text-sm font-semibold text-[#0B0B0D] mb-1.5"
                    >
                      Gelmek İstediğiniz Gün / Saat veya Notunuz (Opsiyonel)
                    </label>
                    <textarea
                      id="contact-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Örn. Bugün saat 15:00 civarı gelmek istiyoruz..."
                      className="w-full px-4 py-3 rounded-lg border border-neutral-300 bg-[#F8F8F5] text-[#0B0B0D] text-sm sm:text-base focus:outline-none focus:border-[#0B0B0D] focus:bg-white transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-[#052310] text-sm sm:text-base font-bold transition-colors"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>WhatsApp ile Gönder ve Randevu Al</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
