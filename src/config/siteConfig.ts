/**
 * ============================================================================
 *  ملف الإعدادات الموحد — مطعم ومقهى ڤيدرو (Vidro Restaurant · Riyadh)
 * ============================================================================
 */

export interface ThemeConfig {
  primary: string;
  primaryHover: string;
  primaryForeground: string;
  accent: string;
  accentSoft: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textMuted: string;
  border: string;
  whatsapp: string;
  whatsappHover: string;
}

export interface ItemOption {
  id: string;
  label: string;
  priceDelta: number;
}

export interface ItemOptionGroup {
  id: string;
  title: string;
  required?: boolean;
  multiSelect?: boolean;
  options: ItemOption[];
}

export interface CatalogItem {
  id: string;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  categoryId: string;
  image: string;
  badge?: string;
  featured?: boolean;
  popular?: boolean;
  tags: string[];
  prepTime?: string;
  caloriesOrDuration?: string;
  optionGroups?: ItemOptionGroup[];
}

export interface Category {
  id: string;
  label: string;
  description: string;
}

export interface Review {
  id: string;
  author: string;
  role: string;
  rating: number;
  date: string;
  text: string;
  orderedItem?: string;
  platform: 'Google' | 'Instagram' | 'HungerStation' | 'Direct';
  avatarInitials: string;
}

export interface BusinessHour {
  day: string;
  shortDay: string;
  hours: string;
  isClosed?: boolean;
}

export interface SiteConfig {
  brand: {
    name: string;
    englishName: string;
    shortName: string;
    tagline: string;
    subTagline: string;
    monogram: string;
    currencySymbol: string;
    currencyPosition: 'prefix' | 'suffix';
    announcement: string;
    isAnnouncementEnabled: boolean;
  };
  theme: ThemeConfig;
  contact: {
    whatsappNumber: string;
    displayPhone: string;
    email: string;
    instagramHandle: string;
    instagramUrl: string;
    defaultBookingMessage: string;
    orderHeading: string;
    orderModes: Array<'استلام من الفرع' | 'توصيل' | 'حجز طاولة'>;
  };
  hero: {
    eyebrow: string;
    headline: string;
    highlightedWord: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    heroImage: string;
    heroImageAlt: string;
    ratingScore: string;
    ratingCount: string;
    floatingCardTitle: string;
    floatingCardSubtitle: string;
    stats: Array<{ value: string; label: string }>;
  };
  trustStrip: Array<{ title: string; subtitle: string; icon: 'flame' | 'clock' | 'sparkles' | 'shield' }>;
  categories: Category[];
  items: CatalogItem[];
  reviewsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    averageRating: string;
    totalReviews: string;
    ctaLabel: string;
    items: Review[];
  };
  location: {
    eyebrow: string;
    title: string;
    addressLine1: string;
    addressLine2: string;
    neighborhood: string;
    landmark: string;
    parkingNote: string;
    mapQueryUrl: string;
    coordinatesLabel: string;
    openLabel: string;
    closedLabel: string;
    serviceRadius: string;
    hours: BusinessHour[];
  };
  footer: {
    blurb: string;
    copyrightOwner: string;
  };
}

export const siteConfig: SiteConfig = {
  brand: {
    name: 'ڤيدرو',
    englishName: 'Vidro Restaurant & Specialty Café',
    shortName: 'ڤيدرو',
    tagline: 'قهوة مختصة، فطور ومأكولات عصرية · الرياض',
    subTagline: 'محاصيل قهوة مختصة، فطور صباحي فاخر وأطباق طازجة طوال اليوم.',
    monogram: 'V',
    currencySymbol: 'ر.س',
    currencyPosition: 'suffix',
    announcement: 'عرض الصباح في ڤيدرو: اطلب صندوق الفطور أو احجز طاولتك عبر الواتساب',
    isAnnouncementEnabled: true,
  },

  theme: {
    primary: '#3B2618',
    primaryHover: '#281910',
    primaryForeground: '#FFFFFF',
    accent: '#B5895A',
    accentSoft: '#F3E9DC',
    background: '#F7F2EB',
    surface: '#FFFFFF',
    surfaceAlt: '#ECE3D5',
    text: '#241710',
    textMuted: '#6F5B4B',
    border: '#E2D6C5',
    whatsapp: '#1FA855',
    whatsappHover: '#178B45',
  },

  contact: {
    whatsappNumber: '966555351612',
    displayPhone: '+966 55 535 1612',
    email: 'hello@vidro.sa',
    instagramHandle: '@vidro.riyadh',
    instagramUrl: 'https://instagram.com',
    defaultBookingMessage:
      'السلام عليكم ڤيدرو، أرغب في حجز طاولة أو الطلب من المنيو.',
    orderHeading: 'طلب جديد — مطعم ومقهى ڤيدرو (الرياض)',
    orderModes: ['استلام من الفرع', 'توصيل', 'حجز طاولة'],
  },

  hero: {
    eyebrow: 'الرياض · يومياً من 7:00 صباحاً – 12:00 منتصف الليل',
    headline: 'صباحات دافئة،',
    highlightedWord: 'وقهوة مختصة بمذاق استثنائي.',
    description:
      'أطباق فطور وغداء محضّرة من مكونات طازجة، مخبوزات فرنسية هشة، ومحاصيل قهوة مختصة في قلب الرياض — احجز طاولتك أو اطلب مسبقاً عبر الواتساب.',
    primaryCta: 'تصفح المنيو',
    secondaryCta: 'احجز عبر الواتساب',
    heroImage: '/images/hero.jpg',
    heroImageAlt: 'سفرة مطعم ومقهى ڤيدرو للفطور والقهوة المختصة في الرياض',
    ratingScore: '4.9',
    ratingCount: '760+ تقييم',
    floatingCardTitle: 'يُخبز طازجاً كل صباح',
    floatingCardSubtitle: 'كروسان البستاشيو وتارتين الساوردو متوفرة يومياً من الساعة 7 صباحاً',
    stats: [
      { value: '12 د', label: 'متوسط التحضير' },
      { value: '100%', label: 'بن مختص طازج' },
      { value: '4.9★', label: 'تقييم الضيوف بالرياض' },
    ],
  },

  trustStrip: [
    {
      title: 'تحميص مختص',
      subtitle: 'محاصيل إثيوبية وكولومبية فاخرة',
      icon: 'sparkles',
    },
    {
      title: 'مخبوزات يومية',
      subtitle: 'تخمير طبيعي وزبدة فرنسية',
      icon: 'flame',
    },
    {
      title: 'حجز واستلام سريع',
      subtitle: 'مباشرة عبر الواتساب بدون انتظار',
      icon: 'clock',
    },
    {
      title: 'أجواء هادئة وعصرية',
      subtitle: 'جلسات داخلية وخارجية بالرياض',
      icon: 'shield',
    },
  ],

  categories: [
    {
      id: 'all',
      label: 'جميع الأصناف',
      description: 'كافة أطباق الفطور، الغداء، المخبوزات والقهوة المختصة',
    },
    {
      id: 'breakfast',
      label: 'الفطور الصباحي',
      description: 'أطباق البيض، الساوردو والشكشوكة طوال اليوم',
    },
    {
      id: 'dining',
      label: 'الأطباق الرئيسية',
      description: 'باولز وأطباق متوازنة للغداء والعشاء',
    },
    {
      id: 'bakery',
      label: 'المخبوزات والحلويات',
      description: 'كروسان محمص ومخبوزات فرنسية يومية',
    },
    {
      id: 'coffee',
      label: 'القهوة المختصة',
      description: 'إسبريسو، لاتيه بارد ومشروبات موسمية',
    },
  ],

  items: [
    {
      id: 'truffle-mushroom-tartine',
      name: 'تارتين الفطر البري والكمأة',
      shortDescription: 'فطر بري مشوي مع ريكوتا مخفوقة بالكمأة وزعتر طازج على خبز الساوردو المحمص.',
      description:
        'شريحة سميكة من خبز الساوردو المخمّر 48 ساعة، تُدهن بجبنة الريكوتا بالكمأة السوداء وتُغطى بالفطر البري المشوي وزيت الزيتون البكر.',
      price: 58,
      categoryId: 'breakfast',
      image: '/images/truffle-tartine.jpg',
      badge: 'توصية الشيف',
      featured: true,
      popular: true,
      tags: ['نباتي', 'توقيع ڤيدرو'],
      prepTime: '12 دقيقة',
      caloriesOrDuration: '490 سعرة',
      optionGroups: [
        {
          id: 'addons',
          title: 'إضافات اختيارية',
          multiSelect: true,
          options: [
            { id: 'poached-egg', label: 'بيض مسلوق عضوي', priceDelta: 12 },
            { id: 'avocado', label: 'نصف أفوكادو مشوي', priceDelta: 14 },
          ],
        },
      ],
    },
    {
      id: 'pistachio-croissant',
      name: 'كروسان كريمة البستاشيو المحمص',
      shortDescription: 'كروسان زبدة فرنسية محشو بكريمة الفستق الصقلي الغنية ورشة فستق مجروش.',
      description:
        'كروسان مورق بـ 27 طبقة يُخبز كل صباح ويُحشى بكريمة الفستق المحمص الفاخرة مع لمسة ماء زهر خفيفة.',
      price: 32,
      compareAtPrice: 38,
      categoryId: 'bakery',
      image: '/images/pistachio-croissant.jpg',
      badge: 'الأكثر طلباً',
      featured: true,
      popular: true,
      tags: ['مخبوز يومياً', 'نباتي'],
      prepTime: 'جاهز الآن',
      caloriesOrDuration: '410 سعرة',
      optionGroups: [
        {
          id: 'box',
          title: 'خيار التقديم',
          required: true,
          options: [
            { id: 'single', label: 'قطعة واحدة', priceDelta: 0 },
            { id: 'box-4', label: 'بوكس صباحي (4 قطع)', priceDelta: 84 },
          ],
        },
      ],
    },
    {
      id: 'honey-cardamom-latte',
      name: 'آيسد لاتيه العسل والهيل',
      shortDescription: 'دبل شوت إسبريسو مختص مع عسل الزهور البرية، هيل أخضر وحليب بارد مخملي.',
      description:
        'إسبريسو من محصول إثيوبي فاخر يُسكب فوق الثلج مع العسل الطبيعي ولمسة هيل ناعمة — متوفر بارد أو ساخن.',
      price: 26,
      categoryId: 'coffee',
      image: '/images/iced-latte.jpg',
      badge: 'الأكثر مبيعاً',
      featured: true,
      popular: true,
      tags: ['قهوة مختصة', 'خالي من الجلوتين'],
      prepTime: '4 دقائق',
      caloriesOrDuration: '170 سعرة',
      optionGroups: [
        {
          id: 'temp',
          title: 'درجة الحرارة',
          required: true,
          options: [
            { id: 'iced', label: 'بارد (مثلج)', priceDelta: 0 },
            { id: 'hot', label: 'ساخن', priceDelta: 0 },
          ],
        },
        {
          id: 'milk',
          title: 'نوع الحليب',
          required: true,
          options: [
            { id: 'whole', label: 'حليب طازج كامل الدسم', priceDelta: 0 },
            { id: 'oat', label: 'حليب الشوفان', priceDelta: 5 },
            { id: 'almond', label: 'حليب اللوز', priceDelta: 5 },
          ],
        },
      ],
    },
    {
      id: 'vidro-shakshuka',
      name: 'شكشوكة ڤيدرو بالجبن والساوردو',
      shortDescription: 'مقلاة طماطم متبلة بالفلفل المشوي، بيض طازج، جبنة فيتا وخبز ساوردو محمص.',
      description:
        'شكشوكة غنية مطهوة ببطء مع الطماطم والفلفل الأحمر المشوي والكمون، تُقدّم ساخنة مع جبنة الفيتا والكزبرة وخبز الساوردو.',
      price: 54,
      categoryId: 'breakfast',
      image: '/images/shakshuka.jpg',
      badge: 'مفضل الفطور',
      featured: false,
      popular: true,
      tags: ['فطور', 'نباتي'],
      prepTime: '14 دقيقة',
      caloriesOrDuration: '560 سعرة',
    },
    {
      id: 'salmon-harvest-bowl',
      name: 'باول السلمون المشوي بالكينوا والطحينة',
      shortDescription: 'فيليه سلمون مقرمش، أفوكادو مشوي، كينوا ثلاثية الألوان، جزر مشوي وصوص الطحينة.',
      description:
        'طبق متكامل للغداء أو العشاء يجمع بين السلمون النرويجي المشوي مع الكينوا، الخضار الموسمية المحمصة، وصلصة الطحينة بالليمون.',
      price: 78,
      categoryId: 'dining',
      image: '/images/salmon-bowl.jpg',
      badge: 'غني بالبروتين',
      tags: ['غداء وعشاء', 'خالي من الجلوتين'],
      prepTime: '16 دقيقة',
      caloriesOrDuration: '620 سعرة',
    },
    {
      id: 'espresso-tonic',
      name: 'إسبريسو تونيك بزهر البرتقال',
      shortDescription: 'إسبريسو مختص فوق مياه التونيك الغازية مع قشر البرتقال الطازج وإكليل الجبل.',
      description:
        'مشروب منعش ومتوازن من الإسبريسو الإثيوبي العطري ومياه التونيك الفوارة ونكهة البرتقال.',
      price: 28,
      categoryId: 'coffee',
      image: '/images/espresso-tonic.jpg',
      badge: 'جديد',
      tags: ['قهوة مختصة', 'منعش'],
      prepTime: '4 دقائق',
      caloriesOrDuration: '85 سعرة',
    },
    {
      id: 'vidro-brunch-box',
      name: 'صندوق فطور ڤيدرو للمشاركة (4 أشخاص)',
      shortDescription: '4 كروسان مختار + 2 تارتين ساوردو + فواكه موسمية + كاراف لاتيه بارد 1 لتر.',
      description:
        'مثالي لاجتماعات الصباح أو جلسات العائلة في الرياض — يأتيكم في تغليف أنيق وجاهز للتقديم مباشرة.',
      price: 215,
      compareAtPrice: 255,
      categoryId: 'breakfast',
      image: '/images/brunch-box.jpg',
      badge: 'وفّر 40 ر.س',
      tags: ['للمشاركة', 'مخبوز يومياً'],
      prepTime: '22 دقيقة',
      caloriesOrDuration: 'يكفي 4 أشخاص',
    },
  ],

  reviewsSection: {
    eyebrow: 'آراء ضيوفنا في الرياض',
    title: 'تقييم 4.9 نجوم من أكثر من 760 ضيفاً',
    subtitle:
      'من فنجان قهوة الصباح إلى جلسات الفطور والعشاء الهادئة — إليكم انطباعات ضيوف ڤيدرو.',
    averageRating: '4.9',
    totalReviews: '760',
    ctaLabel: 'احجز طاولتك الآن',
    items: [
      {
        id: 'r1',
        author: 'نورة السبيعي',
        role: 'ضيفة دائمة · الرياض',
        rating: 5,
        date: 'قبل يومين',
        text: 'المكان هادئ وأنيق جداً، كروسان البستاشيو وآيسد لاتيه الهيل من ألذ ما جربت في الرياض. الحجز عبر الواتساب سريع ومرتب.',
        orderedItem: 'كروسان كريمة البستاشيو المحمص',
        platform: 'Google',
        avatarInitials: 'ن س',
      },
      {
        id: 'r2',
        author: 'طلال الحربي',
        role: 'تقييم موثق',
        rating: 5,
        date: 'قبل أسبوع',
        text: 'فطور ڤيدرو ممتاز جداً، تارتين الفطر والكمأة والشكشوكة طازجة والخدمة راقية، سواء في الجلسة أو طلب الاستلام.',
        orderedItem: 'تارتين الفطر البري والكمأة',
        platform: 'Instagram',
        avatarInitials: 'ط ح',
      },
      {
        id: 'r3',
        author: 'ريم الغامدي',
        role: 'مرشدة محلية',
        rating: 5,
        date: 'قبل أسبوعين',
        text: 'طلبنا صندوق الفطور للمكتب عبر الواتساب ووصلنا مرتب وساخن، القهوة المختصة طعمها متوازن جداً.',
        orderedItem: 'صندوق فطور ڤيدرو للمشاركة',
        platform: 'Google',
        avatarInitials: 'ر غ',
      },
    ],
  },

  location: {
    eyebrow: 'موقعنا في الرياض',
    title: 'تفضل بزيارتنا في حي حطين — الرياض',
    addressLine1: 'طريق الأمير تركي بن عبدالعزيز الأول، حي حطين',
    addressLine2: 'الرياض 13513، المملكة العربية السعودية',
    neighborhood: 'حي حطين · الرياض',
    landmark: 'بالقرب من البوليفارد، جلسات داخلية وتراس خارجي',
    parkingNote: 'مواقف سيارات مخصصة أمام المقهى والمطعم',
    mapQueryUrl: 'https://maps.google.com/?q=Hittin+Riyadh+Saudi+Arabia',
    coordinatesLabel: '24.7648° N · 46.6025° E',
    openLabel: 'مفتوح الآن',
    closedLabel: 'مغلق الآن',
    serviceRadius: 'توصيل سريع لجميع أحياء شمال ووسط الرياض',
    hours: [
      { day: 'السبت', shortDay: 'سبت', hours: '7:00 صباحاً – 12:00 منتصف الليل' },
      { day: 'الأحد', shortDay: 'أحد', hours: '7:00 صباحاً – 12:00 منتصف الليل' },
      { day: 'الإثنين', shortDay: 'إثنين', hours: '7:00 صباحاً – 12:00 منتصف الليل' },
      { day: 'الثلاثاء', shortDay: 'ثلاثاء', hours: '7:00 صباحاً – 12:00 منتصف الليل' },
      { day: 'الأربعاء', shortDay: 'أربعاء', hours: '7:00 صباحاً – 12:00 منتصف الليل' },
      { day: 'الخميس', shortDay: 'خميس', hours: '7:00 صباحاً – 1:00 صباحاً' },
      { day: 'الجمعة', shortDay: 'جمعة', hours: '8:00 صباحاً – 1:00 صباحاً' },
    ],
  },

  footer: {
    blurb:
      'مطعم ومقهى ڤيدرو في الرياض — قهوة مختصة، فطور طازج طوال اليوم، وأطباق عصرية مع حجز وطلب فوري عبر الواتساب.',
    copyrightOwner: 'ڤيدرو · Vidro Restaurant Riyadh',
  },
};

export function formatPrice(amount: number): string {
  const formatted = amount.toFixed(amount % 1 === 0 ? 0 : 2);
  return siteConfig.brand.currencyPosition === 'prefix'
    ? `${siteConfig.brand.currencySymbol}${formatted}`
    : `${formatted} ${siteConfig.brand.currencySymbol}`;
}
