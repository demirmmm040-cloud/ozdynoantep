export type PageId =
  | 'anasayfa'
  | 'hizmetler'
  | 'blog'
  | 'rehber'
  | 'hakkimizda'
  | 'surec'
  | 'iletisim';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: 'motor' | 'kaporta' | 'mekanik' | 'elektronik';
  shortSummary: string;
  description: string;
  checks: string[];
  featured?: boolean;
}

export interface PackageOption {
  id: string;
  name: string;
  audience: string;
  summary: string;
  includedItems: string[];
  highlighted?: boolean;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: 'tesis' | 'test' | 'salon';
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  category: 'Ekspertiz Rehberi' | 'Motor & Mekanik' | 'Kaporta & Boya' | 'Güvenlik & Sorgu';
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  image: string;
  imageAlt: string;
  sections: {
    heading: string;
    body: string;
  }[];
  takeaways: string[];
}

export interface GuideItem {
  number: string;
  term: string;
  category: 'Kaporta' | 'Motor' | 'Evrak & Hasar';
  summary: string;
  detail: string;
}

export const BUSINESS_INFO = {
  name: 'Öz Dyno Net Oto Ekspertiz',
  shortBrand: 'DYNO NET',
  tagline: 'Gaziantep TSE Belgeli Bağımsız Oto Ekspertiz Merkezi',
  motto: 'Dürüst, bağımsız, kaliteli hizmet anlayışıyla 2. elde risk almayın.',
  address: 'Sanayi, 60047. Cd. No:109, 27100 Şehitkamil / Gaziantep',
  district: 'Şehitkamil, Gaziantep',
  hoursSummary: 'Pazartesi – Cumartesi · Kapanış: 18:30',
  hoursDetail: [
    { days: 'Pazartesi – Cuma', time: '08:30 – 18:30' },
    { days: 'Cumartesi', time: '08:30 – 18:30' },
    { days: 'Pazar', time: 'Randevulu / Bilgi İçin Arayınız' },
  ],
  phones: [
    { label: 'İstasyon Hattı', display: '0554 885 55 01', href: 'tel:+905548855501', whatsapp: '905548855501' },
    { label: 'Yetkili Mobil 1', display: '0532 365 82 84', href: 'tel:+905323658284', whatsapp: '905323658284' },
    { label: 'Yetkili Mobil 2', display: '0506 852 07 70', href: 'tel:+905068520770', whatsapp: '905068520770' },
  ],
  whatsappUrl:
    'https://wa.me/905548855501?text=Merhaba%2C%20%C3%96z%20Dyno%20Net%20Oto%20Ekspertiz%20hakk%C4%B1nda%20bilgi%20ve%20randevu%20almak%20istiyorum.',
  instagramUrl: 'https://www.instagram.com/dynonetoto/',
  instagramHandle: '@dynonetoto',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=%C3%96z+Dyno+Net+Oto+Ekspertiz+Sanayi+60047+Cd+No+109+%C5%9Eehitkamil+Gaziantep',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Sanayi%2C%2060047.%20Cd.%20No%3A109%2C%2027100%20%C5%9Eehitkamil%2FGaziantep&t=&z=16&ie=UTF8&iwloc=&output=embed',
  logoSrc: '/assets/gallery/logo.jpg',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'dyno-test',
    number: '01',
    title: '4x4 ve 4x2 Dyno Motor Performans Testi',
    category: 'motor',
    featured: true,
    shortSummary: 'Aracın ürettiği gerçek beygir gücü, tork değeri ve aktarma kayıpları dinamometre üzerinde ölçülür.',
    description:
      'Motorun fabrika verilerine göre güncel sağlık durumu, tekerleğe aktarılan güç, şanzıman geçiş tepkileri ve turbo basınç verimliliği bilgisayarlı dinamometre platformunda test edilir. Hem önden/arkadan itişli hem de 4x4 çekiş sistemli araçlar için tam uyumludur.',
    checks: [
      'Motor beygir (HP) ve tork (Nm) ölçümü',
      'Tekerleğe aktarılan güç ve güç aktarma kaybı analizi',
      '4x4 ve 4x2 çekiş sistemlerine uygun senkronize tambur testi',
      'Motor üfleme, yağ yakma ve duman kontrolü',
      'Turbo, enjektör ve soğutma sistemi performans gözlemi',
    ],
  },
  {
    id: 'boya-kaporta',
    number: '02',
    title: 'Boya ve Kaporta Kontrolü (Mikron Ölçümü)',
    category: 'kaporta',
    featured: true,
    shortSummary: 'Tüm paneller mikron kalınlık cihazları ve özel aydınlatma altında incelenir.',
    description:
      'Aracın geçmişte geçirdiği kazalar, değişen parçalar, lokal boya veya tam boya işlemleri, macunlu bölgeler ve sök-tak müdahaleler yüksek hassasiyetli dijital ölçüm cihazları ve uzman gözüyle tek tek kayıt altına alınır.',
    checks: [
      'Dijital mikron ölçer ile tüm gövde panellerinin boya kalınlık analizi',
      'Değişen parça, sök-tak cıvata ve punto izi kontrolü',
      'Şasi, podye, direkler ve marşpiyel yapısal bütünlük incelemesi',
      'Bagaj havuzu, ön panel ve tampon demiri hasar kontrolü',
      'Dolu hasarı, göçük düzeltme ve vernik yanığı tespiti',
    ],
  },
  {
    id: 'obd-beyin',
    number: '03',
    title: 'OBD Beyin ve Elektronik Arıza Tespiti',
    category: 'elektronik',
    shortSummary: 'Araç kontrol ünitelerindeki aktif ve geçmiş hata kodları lisanslı diagnostik cihazlarla okunur.',
    description:
      'Modern araçların motor, ABS, ESP, şanzıman, hava yastığı (airbag) ve konfor modüllerindeki gizli arızalar ya da silinmeye çalışılmış uyarı kodları profesyonel diagnostik sistemlerle detaylı şekilde taranır.',
    checks: [
      'Motor kontrol ünitesi (ECU) aktif ve pasif arıza kodları',
      'Airbag (SRS) modülü ve emniyet kemeri direnç/müdahale kontrolü',
      'ABS, ESP ve elektronik fren destek sistemleri taraması',
      'Otomatik şanzıman beyni (TCU) hata ve sıcaklık verileri',
      'DPF (Partikül Filtresi), EGR ve AdBlue sistem durumu kontrolü',
    ],
  },
  {
    id: 'fren-suspansiyon-yanal',
    number: '04',
    title: 'Fren, Süspansiyon ve Yanal Kayma Testi',
    category: 'mekanik',
    featured: true,
    shortSummary: 'Sürüş güvenliğini doğrudan belirleyen fren dengesi, amortisör tutuşu ve aks sapmaları ölçülür.',
    description:
      'Araç tekerleklerinin sağ-sol fren tutma farkları, el freni verimi, amortisörlerin yol tutuş yüzdeleri ve ön-arka dingil hizalama sapmaları kalibre edilmiş test hatlarında sayısal verilerle raporlanır.',
    checks: [
      'Ön ve arka akslarda sağ/sol fren kuvveti ve sapma yüzdesi',
      'El freni mekanik tutuş ve kilitleme performansı',
      'Dört tekerlek amortisör ve süspansiyon verimlilik testi',
      'Yanal kayma platformunda rot ve dingil hizalama sapma ölçümü',
      'Fren hidroliği nem oranı ve disk/balata aşınma gözlemi',
    ],
  },
  {
    id: 'alt-takim-lift',
    number: '05',
    title: 'Lift Üzerinde Alt Takım ve Mekanik Kontrol',
    category: 'mekanik',
    shortSummary: 'Araç hidrolik lift ile kaldırılarak alt şasi, yağ kaçakları ve yürüyen aksam incelenir.',
    description:
      'Gözle görünmeyen alt gövde darbeleri, karter veya şanzıman keçelerinden kaynaklanan yağ ve antifriz sızıntıları, salıncak burçları, rot başları ve egzoz hattı lift altında aydınlatmalı inceleme ile değerlendirilir.',
    checks: [
      'Motor, şanzıman ve diferansiyel bölgesinde yağ/sıvı kaçak kontrolü',
      'Alt şasi, travers, taban sacı ezik ve paslanma incelemesi',
      'Salıncak, rotil, Z-rot, aks körükleri ve rulman boşluk kontrolü',
      'Egzoz hattı, katalizör ve susturucu fiziki durum kontrolü',
      'Lastik diş derinlikleri, üretim tarihleri ve jant eğrilik gözlemi',
    ],
  },
  {
    id: 'conta-sivi-aku',
    number: '06',
    title: 'Motor Conta Kaçak, Akü ve Sıvı Testleri',
    category: 'motor',
    shortSummary: 'Silindir kapak conta kaçağı kimyasal testi ile birlikte akü ve soğutma sıvıları ölçülür.',
    description:
      'Motor soğutma suyuna egzoz gazı karışıp karışmadığını gösteren özel kimyasal conta kaçak testi uygulanır. Aynı zamanda akü marş gücü, şarj dinamosu voltajı ve antifriz donma derecesi ölçülür.',
    checks: [
      'Silindir kapak conta kaçak (karbon/CO2) kimyasal testi',
      'Akü sağlığı (SOH) ve marş basma gücü (CCA) ölçümü',
      'Alternatör (şarj dinamosu) regülatör voltaj testi',
      'Antifriz koruma derecesi ve soğutma suyu basınç kontrolü',
      'Motor yağı seviye, kıvam ve su karışımı kontrolü',
    ],
  },
  {
    id: 'airbag-ic-donanim',
    number: '07',
    title: 'Airbag, İç Mekan ve Fonksiyon Kontrolleri',
    category: 'elektronik',
    shortSummary: 'Güvenlik ekipmanları, klima performansı ve tüm kabin içi donanımlar test edilir.',
    description:
      'Görünürde sorunsuz duran ancak geçmiş hasarda işlem görmüş olabilecek torpido/koltuk airbag kapakları, emniyet kemerleri, klima soğutma sıcaklığı, cam tavan ve multimedya fonksiyonları kontrol edilir.',
    checks: [
      'Torpido, direksiyon, yan perde ve koltuk airbag fiziki kontrolleri',
      'Emniyet kemeri üretim tarihi ve kilitleme mekanizması incelemesi',
      'Klima soğutma/ısıtma üfleme performansı ve fan kademeleri',
      'Sunroof/cam tavan rayları, elektrikli aynalar ve cam mekanizmaları',
      'Aydınlatma grubu, far ayarları ve silecek fonksiyonları',
    ],
  },
  {
    id: 'tramer-kilometre',
    number: '08',
    title: 'Kilometre, Hasar Kaydı ve Genel Raporlama',
    category: 'elektronik',
    shortSummary: 'OBD beyin verileriyle kilometre tutarlılığı değerlendirilir ve yazılı rapor sunulur.',
    description:
      'Araç beyin modüllerinde kayıtlı çalışma saatleri ve kilometre verileri gösterge paneliyle karşılaştırılır. Tüm testlerin ardından uzman teknisyenimiz alıcı ve satıcıya tarafsız sözlü brifing ve yazılı TSE standartlı rapor verir.',
    checks: [
      'Gösterge ve beyin üniteleri arası kilometre tutarlılık kontrolü',
      'Hasar ve tramer geçmişi bilgilendirme yönlendirmesi',
      'Şasi numarası (VIN) ve motor numarası fiziki eşleştirme',
      'Tüm bulguların fotoğraflı ve imzalı yazılı ekspertiz raporu',
      'Sonuçların teknik uzman eşliğinde şeffaf sözlü açıklaması',
    ],
  },
];

export const PACKAGES: PackageOption[] = [
  {
    id: 'standart',
    name: 'Temel Kontrol Paketi',
    audience: 'Hızlı ön değerlendirme isteyenler için',
    summary: 'Aracın kaporta geçmişi ve temel beyin arıza durumunu netleştiren başlangıç incelemesi.',
    includedItems: [
      'Mikron cihazıyla boya ve kaporta kontrolü',
      'Değişen, sök-tak ve şasi/podye incelemesi',
      'OBD bilgisayarlı beyin ve arıza taraması',
      'Yazılı ve sözlü ekspertiz raporu',
    ],
  },
  {
    id: 'full',
    name: 'Full Ekspertiz Paketi',
    audience: '2. el alımda en çok tercih edilen kapsam',
    summary: 'Motor performansı, fren-süspansiyon, alt takım ve kaporta dahil uçtan uca kapsamlı inceleme.',
    highlighted: true,
    includedItems: [
      '4x2 / 4x4 Dyno motor performans testi',
      'Boya, kaporta, şasi, podye ve direk kontrolü',
      'Fren, amortisör ve yanal kayma test hattı',
      'Lift üzerinde alt takım ve yağ kaçak kontrolü',
      'OBD elektronik beyin ve kilometre tutarlılık taraması',
      'Akü, sıvı ve iç donanım fonksiyon kontrolleri',
    ],
  },
  {
    id: 'vip',
    name: 'VIP Kapsamlı & 4x4 Paketi',
    audience: 'Üst segment, SUV ve şehir dışı alıcılar için',
    summary: 'Conta kaçak kimyasal testi, detaylı airbag/emniyet kemeri incelemesi ve tam donanım kontrolü içerir.',
    includedItems: [
      'Full Ekspertiz Paketindeki tüm test ve kontroller',
      'Motor silindir kapak conta kaçak kimyasal testi',
      'Airbag ve emniyet kemeri fiziki/tarih kontrolü',
      '4x4 aktarma ve diferansiyel detaylı değerlendirmesi',
      'Detaylı fotoğraflı dijital & basılı TSE-HYB raporu',
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Araç Kabulü ve Kimlik Eşleştirme',
    duration: 'Yaklaşık 5 dk',
    description:
      'Aracınız Gaziantep Şehitkamil istasyonumuza alınır. Ruhsat, şasi numarası (VIN) ve seçtiğiniz ekspertiz kapsamı teyit edilir. Bekleme salonumuzda çay/kahve eşliğinde süreci canlı izleyebilirsiniz.',
  },
  {
    number: '02',
    title: 'Boya, Kaporta ve Şasi Analizi',
    duration: 'Yaklaşık 15 dk',
    description:
      'Özel aydınlatmalı alanda dijital mikron cihazları ile tüm dış paneller, kapı içleri, direkler, podye, şasi uçları ve bagaj havuzu ölçülerek değişen veya boyalı parçalar işaretlenir.',
  },
  {
    number: '03',
    title: 'OBD Elektronik ve Beyin Taraması',
    duration: 'Yaklaşık 10 dk',
    description:
      'Lisanslı arıza tespit cihazları bağlanarak motor, şanzıman, ABS, ESP ve airbag modüllerindeki hata kodları, geçmiş kayıtlar ve kilometre tutarlılık verileri incelenir.',
  },
  {
    number: '04',
    title: 'Dyno, Fren, Süspansiyon ve Yanal Kayma',
    duration: 'Yaklaşık 15 dk',
    description:
      'Araç dinamometre ve süspansiyon test hattına alınır. Motor beygir/tork gücü, fren sağ-sol dengesi, amortisör tutuşu ve yanal kayma değerleri ölçülür.',
  },
  {
    number: '05',
    title: 'Lift Üzerinde Alt Takım ve Kaçak Kontrolü',
    duration: 'Yaklaşık 10 dk',
    description:
      'Hidrolik lift ile kaldırılan aracın alt şasisi, ön/arka yürüyen aksamı, motor ve şanzıman altı yağ-sıvı sızıntıları ve egzoz sistemi teknisyenlerimizce kontrol edilir.',
  },
  {
    number: '06',
    title: 'Tarafsız Raporlama ve Sözlü Sunum',
    duration: 'Yaklaşık 10 dk',
    description:
      'Tüm veriler bir araya getirilir. Uzmanımız hem alıcıya hem satıcıya bulguları sade, anlaşılır bir dille anlatır ve imzalı yazılı ekspertiz raporunuzu teslim eder.',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Ekspertiz işlemi ortalama ne kadar sürer?',
    answer:
      'Seçtiğiniz kontrol kapsamına ve aracın teknik özelliklerine bağlı olarak ortalama 45 ila 60 dakika arasında tamamlanır. Şehir dışından gelen veya acelesi olan misafirlerimiz için randevu ile öncelikli istasyon planlaması yapılmaktadır.',
  },
  {
    question: 'Fiyat bilgisi ve randevu nasıl alabilirim?',
    answer:
      'Araç segmenti (binek, SUV, hafif ticari, 4x4) ve talep edilen test paketine göre en güncel bilgiyi doğrudan WhatsApp hattımızdan veya 0554 885 55 01 / 0532 365 82 84 numaralı telefonlarımızdan öğrenebilirsiniz.',
  },
  {
    question: 'TSE belgeniz mevcut mu ve raporlarınız geçerli mi?',
    answer:
      'Evet, Öz Dyno Net Oto Ekspertiz TSE-HYB hizmet yeterlilik belgesine sahiptir. Verdiğimiz tüm raporlar yasal standartlara uygun, bağımsız ve tarafsız teknik ölçümlere dayanır.',
  },
  {
    question: 'Hangi araç gruplarına ekspertiz yapıyorsunuz?',
    answer:
      'Binek otomobiller, 4x4 SUV araçlar, panelvan ve hafif ticari araçlar (örneğin Mercedes Vito, Fiat Doblo, Ford Transit/Connect ve benzeri) için uygun test platformlarımız ve liftlerimiz mevcuttur.',
  },
  {
    question: 'Alıcı ve satıcı aynı anda test alanını görebilir mi?',
    answer:
      'İstasyonumuzda yer alan cam bölmeli bekleme salonumuzdan tüm test aşamalarını şeffaf bir şekilde izleyebilir, rapor açıklama alanında teknisyenimizden birebir teknik brifing alabilirsiniz.',
  },
  {
    question: 'Çalışma saatleriniz nedir ve Pazar günü açık mısınız?',
    answer:
      'Hafta içi ve Cumartesi günleri saat 18:30’a kadar kesintisiz hizmet veriyoruz. Mesai dışı veya Pazar günü randevu talepleriniz için WhatsApp ya da telefon üzerinden bizimle iletişime geçebilirsiniz.',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'dis-cephe-on',
    src: '/assets/gallery/dis-cephe-on.webp',
    title: 'Öz Dyno Net İstasyon Girişi',
    caption: 'Şehitkamil Sanayi 60047. Cadde üzerindeki geniş girişli ekspertiz merkezimiz.',
    category: 'tesis',
  },
  {
    id: 'dyno-audi-teknisyen',
    src: '/assets/gallery/dyno-audi-teknisyen.webp',
    title: 'Dyno Üzerinde Uzman İnceleme',
    caption: 'Binek araçların motor performans ve kaput içi kontrolleri uzman ekibimiz tarafından yapılır.',
    category: 'test',
  },
  {
    id: 'dyno-vito',
    src: '/assets/gallery/dyno-vito.webp',
    title: 'Ticari ve Çoklu Araç Test Hattı',
    caption: 'Binek araçların yanı sıra hafif ticari ve VIP minibüsler de test tamburlarımıza uygundur.',
    category: 'test',
  },
  {
    id: 'lifte-arac-kontrol',
    src: '/assets/gallery/lifte-arac-kontrol.webp',
    title: 'Lift Alt Takım ve Raporlama Alanı',
    caption: 'Hidrolik lift üzerinde alt takım kontrolleri yapılırken aynı anda bilgisayarlı veriler işlenir.',
    category: 'test',
  },
  {
    id: 'bekleme-salonu',
    src: '/assets/gallery/bekleme-salonu.webp',
    title: 'TSE-HYB Belgeli ve Konforlu Bekleme Salonu',
    caption: 'Aracınız incelenirken cam bölmeli bekleme salonumuzda süreci konforla takip edebilirsiniz.',
    category: 'salon',
  },
  {
    id: 'dis-cephe-superb',
    src: '/assets/gallery/dis-cephe-superb.webp',
    title: 'Geniş Araç Kabul ve Park Alanı',
    caption: 'Yoğun günlerde dahi bekleme karmaşası olmadan düzenli araç kabulü sağlanır.',
    category: 'tesis',
  },
  {
    id: 'dis-cephe-yan',
    src: '/assets/gallery/dis-cephe-yan.webp',
    title: 'Çift Hatlı İşletme Yapısı',
    caption: 'Dyno, boya-kaporta, fren ve alt takım hatlarımızla aynı anda birden fazla araca hizmet.',
    category: 'tesis',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'kilometre-dusurme-nasil-anlasilir',
    slug: 'kilometre-dusurme-nasil-anlasilir',
    category: 'Güvenlik & Sorgu',
    title: 'Kilometresi Düşürülmüş Araç Nasıl Anlaşılır? Beyin ve Fiziki İpuçları',
    excerpt:
      'Gösterge panelindeki rakamlar her zaman gerçeği yansıtmaz. OBD beyin verileri, şanzıman kayıtları ve fiziki aşınma kontrolleriyle gerçek kilometrenin nasıl tespit edildiğini inceleyin.',
    readTime: '4 dk okuma',
    date: 'Güncel Rehber',
    image: '/assets/gallery/dyno-audi-teknisyen.webp',
    imageAlt: 'Teknisyenlerin araç beyni ve motor kontrolü yaptığı an',
    sections: [
      {
        heading: 'Gösterge Paneli Tek Başına Yeterli Değildir',
        body: 'İkinci el piyasasında karşılaşılan en riskli müdahalelerden biri kilometre sayacının geri çekilmesidir. Yalnızca gösterge ekranına müdahale edildiğinde, araçtaki diğer kontrol üniteleri çoğu zaman gerçek çalışma saatini ve kilometre bilgisini hafızasında tutmaya devam eder.',
      },
      {
        heading: 'OBD Diagnostik ve Çoklu Modül Okuması',
        body: 'Öz Dyno Net istasyonumuzda lisanslı arıza tespit cihazlarıyla yalnızca motor beynine (ECU) değil; ABS, otomatik şanzıman (TCU), enjektör ve anahtar modüllerine de bağlanılır. Modüller arasında tutarsızlık görülmesi halinde durum şeffaf biçimde rapora işlenir.',
      },
      {
        heading: 'Fiziki Aşınma ve Muayene Geçmişi Uyumu',
        body: 'Direksiyon simidi dokusu, pedal lastikleri, sürücü koltuğu yan desteği, vites topuzu ve disk/balata durumu gibi fiziki göstergeler de aracın kilometre iddiasıyla birlikte değerlendirilir. Bu sayede alıcı sürpriz masraflardan korunur.',
      },
    ],
    takeaways: [
      'Tek bir gösterge verisine güvenmek yerine tüm araç kontrol üniteleri taranmalıdır.',
      'TÜVTÜRK geçmiş kayıtları ile OBD beyin verileri birlikte karşılaştırılmalıdır.',
      'İç mekan yıpranması ile kilometre beyanı arasındaki uyumsuzluk uzman gözüyle değerlendirilmelidir.',
    ],
  },
  {
    id: 'mikron-boya-olcumu-ve-degisen-parca',
    slug: 'mikron-boya-olcumu-ve-degisen-parca',
    category: 'Kaporta & Boya',
    title: 'Mikron Boya Ölçümü Nedir? Boyalı, Lokal Boyalı ve Değişen Parça Farkları',
    excerpt:
      'Fabrika boya kalınlığı kaç mikron olmalıdır? Sök-tak yapılmış ya da macunla düzeltilmiş paneller dijital cihazlar ve uzman gözüyle nasıl ayırt edilir?',
    readTime: '5 dk okuma',
    date: 'Teknik Bilgi',
    image: '/assets/gallery/dis-cephe-superb.webp',
    imageAlt: 'Öz Dyno Net istasyonu önünde binek otomobiller',
    sections: [
      {
        heading: 'Fabrika Standartı Mikron Değerleri',
        body: 'Otomobil markalarına göre değişmekle birlikte fabrika çıkışlı orijinal boya kalınlığı genellikle 80 ila 140 mikron aralığındadır. Temizlik boyası veya ikinci kat boyada bu değer 180–280 mikron bandına yükselirken, macunlu onarımlarda 400 mikron ve üzerine çıkabilir.',
      },
      {
        heading: 'Değişen Parça Boya Cihazında Neden Orijinal Gibi Çıkabilir?',
        body: 'Orijinal çıkma parça takıldığında veya sıfır parça fabrikasyon değerlere yakın boyandığında yalnızca mikron cihazı tek başına yeterli olmayabilir. Bu noktada menteşe cıvatalarındaki anahtar izleri, kapı fitili altı punto kaynak izleri ve panel boşluk simetrisi kontrol edilir.',
      },
      {
        heading: 'Şasi, Podye ve Direk Kontrolünün Önemi',
        body: 'Çamurluk veya tampon gibi dış kozmetik parçalarından çok daha kritik olan nokta aracın taşıyıcı iskeletidir. Şasi uçları, podyeler, A-B-C direkleri ve bagaj havuzu işlem gördüyse güvenlik ve ikinci el değeri doğrudan etkilenir.',
      },
    ],
    takeaways: [
      'Mikron ölçümü kadar vida, mastik ve punto izlerinin incelenmesi şarttır.',
      'Taşıyıcı şasi, podye ve direklerdeki onarımlar sürüş güvenliğini doğrudan belirler.',
      'Aydınlatmalı kapalı istasyon ortamı renk tonu ve vernik farklarını net gösterir.',
    ],
  },
  {
    id: '4x4-ve-binek-araclarda-dyno-testi',
    slug: '4x4-ve-binek-araclarda-dyno-testi',
    category: 'Motor & Mekanik',
    title: 'Dyno Motor Performans Testi Nasıl Yapılır ve Yüzde Kaç Motor Sağlıklıdır?',
    excerpt:
      'Dinamometre testinde sadece beygir yüzdesine bakmak yanıltıcı olabilir. Tork eğrisi, tekerleğe aktarılan güç, şanzıman kayıpları ve 4x4 senkronizasyonu hakkında bilmeniz gerekenler.',
    readTime: '4 dk okuma',
    date: 'Performans Analizi',
    image: '/assets/gallery/dyno-vito.webp',
    imageAlt: 'Dinamometre tamburu üzerinde test edilen araç',
    sections: [
      {
        heading: 'Motor Gücü Nasıl Ölçülür?',
        body: 'Araç dinamometre tamburları üzerine güvenli biçimde sabitlenir ve kademeli olarak hızlandırılır. Sensörler tekerleğe aktarılan gücü, aktarma organlarındaki sürtünme kaybını ve motorun ürettiği toplam beygir (HP) ile tork (Nm) değerlerini hesaplar.',
      },
      {
        heading: '4x4 Çekiş Sistemli Araçlarda Özel Test',
        body: 'Sürekli dört çeker veya akıllı 4x4 sistemine sahip SUV ve binek araçlar, yalnızca iki teker tamburuna çıkarılırsa diferansiyel ve aktarma kutusuna zarar verebilir. Öz Dyno Net istasyonumuzdaki 4x4 uyumlu altyapı dört tekeri senkronize çalıştırarak güvenli test sağlar.',
      },
      {
        heading: 'Sadece Yüzdeye Değil Eğriye Bakın',
        body: 'Turbo basıncındaki dalgalanmalar, enjektör düzensizlikleri veya egzoz/DPF tıkanıklığı dyno grafiğinde ani düşüşler olarak görünür. Bu nedenle elde edilen veriler mutlaka motor mekanik ve conta kaçak testleriyle birlikte yorumlanır.',
      },
    ],
    takeaways: [
      '4x4 araçlar kesinlikle 4x4 senkronize dyno platformunda test edilmelidir.',
      'Motor performans yüzdesi kadar tork eğrisinin düzgünlüğü de önemlidir.',
      'Dyno öncesi soğutma suyu, yağ seviyesi ve lastik basıncı kontrolü yapılmalıdır.',
    ],
  },
  {
    id: 'lift-alt-takim-ve-fren-testinin-onemi',
    slug: 'lift-alt-takim-ve-fren-testinin-onemi',
    category: 'Ekspertiz Rehberi',
    title: 'Kaporta Temiz Çıksa da Lift Alt Takım Kontrolü Neden Atlanmamalıdır?',
    excerpt:
      'Dışarıdan hatasız görünen bir araçta karter yağ kaçağı, şanzıman terlemesi, alt şasi darbesi veya aşınmış amortisörler gizli kalabilir. İşte lift altında bakılan kritik noktalar.',
    readTime: '4 dk okuma',
    date: 'Mekanik Rehber',
    image: '/assets/gallery/lifte-arac-kontrol.webp',
    imageAlt: 'Hidrolik lift üzerinde alt takım kontrolü yapılan ticari araç',
    sections: [
      {
        heading: 'Kaldırım ve Kasis Darbeleri Alttan Belli Olur',
        body: 'Üst kaportasında tek bir boya bulunmayan araçların bir kısmında alt traversten, marşpiyel altından veya yakıt/fren borularından darbe izlerine rastlanabilmektedir. Araç lifte kaldırılmadan bu hasarların görülmesi mümkün değildir.',
      },
      {
        heading: 'Yağ Kaçakları ve Ağır Masraf Habercileri',
        body: 'Motor karter contası, krank keçesi, şanzıman bağlantısı veya turbo hortumlarındaki terleme ve aktif yağ sızıntıları zamanında fark edilmezse satın alma sonrası yüksek bakım maliyetlerine yol açar.',
      },
      {
        heading: 'Fren, Amortisör ve Yanal Kayma Dengesi',
        body: 'Sağ ve sol tekerlek arasındaki fren kuvvet farkı ani frenlemede aracın savrulmasına neden olur. Süspansiyon ve yanal kayma ölçümü ise yol tutuş güvenliğini sayısal olarak belgelendirir.',
      },
    ],
    takeaways: [
      'Kaporta kontrolü asla tek başına aracın masrafsız olduğu anlamına gelmez.',
      'Yağ ve antifriz kaçakları en net şekilde aydınlatmalı lift altında tespit edilir.',
      'Fren ve amortisör testleri aktif sürüş güvenliğiniz için zorunlu kontrollerdir.',
    ],
  },
];

export const GUIDE_ITEMS: GuideItem[] = [
  {
    number: '01',
    term: 'Ağır Hasar & Pert Kaydı',
    category: 'Evrak & Hasar',
    summary: 'Aracın onarım maliyetinin kasko değerini aşması veya güvenlik riski taşıması durumudur.',
    detail:
      'Kasko şirketi tarafından tam hasarlı (pert) sayılan veya ağır hasar kaydı işlenen araçlar onarılarak tekrar trafiğe çıkarılabilir. Bu araçların şasi, podye ve hava yastığı sistemleri mutlaka profesyonel ekspertiz ile kontrol edilmelidir.',
  },
  {
    number: '02',
    term: 'Şasi ve Podye Kontrolü',
    category: 'Kaporta',
    summary: 'Aracın ana taşıyıcı iskeletini oluşturan kritik yapısal kolonlardır.',
    detail:
      'Önden veya arkadan alınan sert darbelerde şasi uçlarında eğilme, doğrultma veya kaynak işlemi görülür. Dış çamurluk veya kaput değişmiş olsa dahi şasi ve podyelerin orijinal kalması aracın sürüş güvenliği açısından belirleyicidir.',
  },
  {
    number: '03',
    term: 'Sök-Tak (Ayar) İşlemi',
    category: 'Kaporta',
    summary: 'Parçanın değişmeden veya boyanmadan yerinden sökülüp tekrar takılmasıdır.',
    detail:
      'Kaporta parçalarının menteşe ve bağlantı cıvatalarındaki boya çatlakları veya anahtar izleri sök-tak göstergesidir. Bazen basit ayar ya da çıkma parça değişimi için yapılır; bu yüzden mikron ölçümüyle birlikte değerlendirilir.',
  },
  {
    number: '04',
    term: 'Conta Kaçak (CO2) Testi',
    category: 'Motor',
    summary: 'Silindir kapak contasının yanık olup olmadığını kimyasal sıvı ile ölçen testtir.',
    detail:
      'Motor hararet gördüğünde silindir kapak contası zarar görür ve soğutma suyuna egzoz gazı karışır. Özel kimyasal test aparatının renk değişimi sayesinde motor sökülmeden conta durumu tespit edilir.',
  },
  {
    number: '05',
    term: 'Yanal Kayma Testi',
    category: 'Motor',
    summary: 'Aracın 1 kilometrede sağa veya sola ne kadar sapma yaptığını metre/km cinsinden ölçer.',
    detail:
      'Rot ayarı bozukluğu, alt takım salıncak eğriliği veya şasi kayıklığı yanal kayma değerini yükseltir. Yüksek sapma hem lastik ömrünü hızla tüketir hem de direksiyon hakimiyetini zayıflatır.',
  },
  {
    number: '06',
    term: 'OBD & Kilometre Tutarlılığı',
    category: 'Evrak & Hasar',
    summary: 'Araç içi elektronik modüllerdeki çalışma saati ve kilometre kayıtlarının incelenmesidir.',
    detail:
      'Motor, şanzıman ve ABS kontrol ünitelerindeki geçmiş veriler okunarak kilometre sayacına müdahale edilip edilmediği ve silinmiş arıza kodları olup olmadığı araştırılır.',
  },
];

