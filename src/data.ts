export type Bi = { fa: string; en: string };

export type Project = {
  n: number;
  /** نام برند */
  name: Bi;
  /** تیتر کوتاه */
  tag: Bi;
  /** شرح کامل — برگرفته از توضیحات واقعی هر سایت */
  desc: Bi;
  cat: Bi;
  url: string;
  slug: string;
  /** فریم‌ورک شناسایی‌شده از خود سایت */
  fw: string;
  /** زبان و جهت سایت مقصد */
  siteLang: "fa" | "en";
};

/** تبدیل ارقام لاتین به ارقام فارسی */
export const faNum = (v: number | string) =>
  String(v).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);

export const pad2 = (n: number) => (n < 10 ? `0${n}` : `${n}`);

export const projectScreenshot = (project: Project) =>
  `/project-screens/${project.slug.replace(/\.vercel\.app$/, "")}.webp`;

export const projects: Project[] = [
  {
    n: 1,
    name: { fa: "رَوَند", en: "Ravand" },
    tag: { fa: "مدیریت هوشمند محیط کار", en: "Smart workplace management" },
    desc: {
      fa: "پلتفرم یکپارچه‌ی مدیریت کارکنان، مرخصی و مأموریت، مکاتبات داخلی، وظایف و گزارش‌های سازمانی با تقویم جلالی.",
      en: "An integrated platform for employee management, leave and travel requests, internal correspondence, tasks and organisational reports with a Jalali calendar.",
    },
    cat: { fa: "سازمانی", en: "Workplace SaaS" },
    url: "https://ravand-rho.vercel.app/",
    slug: "ravand-rho.vercel.app",
    fw: "Next.js",
    siteLang: "fa",
  },
  {
    n: 2,
    name: { fa: "شکیبایی", en: "MR Shakibaei" },
    tag: { fa: "مشاور بازاریابی و استراتژی", en: "Marketing & strategy consulting" },
    desc: {
      fa: "تشخیص دقیق مسئله، تحلیل راهبردی و راه‌حل‌های عملی برای رشد پایدار؛ مشاوره در استراتژی کسب‌وکار، بازاریابی، برندینگ، رشد و تحلیل بازار.",
      en: "Diagnosing the real problem, strategic analysis and practical solutions for sustainable growth — consulting in business strategy, marketing, branding, growth and market analysis.",
    },
    cat: { fa: "مشاوره", en: "Consulting" },
    url: "https://shakibaeewebsite.vercel.app/",
    slug: "shakibaeewebsite.vercel.app",
    fw: "Next.js",
    siteLang: "fa",
  },
  {
    n: 3,
    name: { fa: "هتل پرهام", en: "Hotel Paham" },
    tag: { fa: "سامانه‌ی رزرو هتل مشهد", en: "Mashhad hotel reservation" },
    desc: {
      fa: "سامانه‌ی رزرواسیون آنلاین هتل پرهام در مشهد، ایران؛ جست‌وجوی اتاق، تاریخ اقامت و ثبت رزرو.",
      en: "Online reservation system for Hotel Paham in Mashhad, Iran — room search, stay dates and booking.",
    },
    cat: { fa: "رزرواسیون", en: "Hospitality" },
    url: "https://hotel-reservation-project-lake.vercel.app/",
    slug: "hotel-reservation-project-lake.vercel.app",
    fw: "Next.js",
    siteLang: "fa",
  },
  {
    n: 4,
    name: { fa: "نیکو", en: "Niko" },
    tag: { fa: "وفاداری مشتریان و کش‌بک", en: "Loyalty & cashback" },
    desc: {
      fa: "پلتفرم مدیریت وفاداری مشتریان و کش‌بک: ثبت خرید، صدور کد اختصاصی، کیف پول اعتباری، گزارش‌های تحلیلی و مدیریت چندفروشگاهی.",
      en: "Customer loyalty and cashback platform: purchase registration, unique code issuance, credit wallet, analytics reporting and multi-store management.",
    },
    cat: { fa: "وفاداری مشتریان", en: "Loyalty" },
    url: "https://loyalty-cashback-raf.vercel.app/",
    slug: "loyalty-cashback-raf.vercel.app",
    fw: "Next.js",
    siteLang: "fa",
  },
  {
    n: 5,
    name: { fa: "سفارش‌یار", en: "Sefareshyar" },
    tag: { fa: "مدیریت سفارش رستوران", en: "Restaurant ordering" },
    desc: {
      fa: "پلتفرم چندرستورانه‌ی ثبت سفارش، کارتابل آشپزخانه، پیگیری لحظه‌ای مشتری و اطلاع‌رسانی پیامکی.",
      en: "Multi-restaurant ordering platform with a kitchen ticket carousel, real-time customer tracking and SMS notifications.",
    },
    cat: { fa: "رستوران", en: "F&B Ordering" },
    url: "https://sefareshyar-ebon.vercel.app/",
    slug: "sefareshyar-ebon.vercel.app",
    fw: "Next.js",
    siteLang: "fa",
  },
  {
    n: 6,
    name: { fa: "صندوق‌یار", en: "Sandoghyar" },
    tag: { fa: "صندوق فروش و هوش تجاری کافه", en: "Café POS & analytics" },
    desc: {
      fa: "صندوق‌یار؛ صندوق فروش، مدیریت منو و داشبوردهای تحلیل فروش کافه — دقیق، سریع و فارسی.",
      en: "Sandoghyar — café point of sale, menu management and sales-analytics dashboards: accurate, fast and fully Persian.",
    },
    cat: { fa: "صندوق فروش", en: "Point of Sale" },
    url: "https://sandoghyar.vercel.app/",
    slug: "sandoghyar.vercel.app",
    fw: "Next.js",
    siteLang: "fa",
  },
  {
    n: 7,
    name: { fa: "نوآر°", en: "Noir°" },
    tag: { fa: "منوی دیجیتال و کنسول کافه", en: "Digital menu & console" },
    desc: {
      fa: "نوآر° اتلیه‌ی قهوه‌ی آینده است؛ کنسول مدیریت، منوی دیجیتال و عملیات — مهندسی‌شده مثل یک فضاپیما، ریخته‌شده مثل یک آیین.",
      en: "Noir° is an atelier of future coffee — management console, digital menu and operations, engineered like a spacecraft and poured like a rite.",
    },
    cat: { fa: "کافه", en: "Café Digital" },
    url: "https://online-coffee-menu-three.vercel.app/",
    slug: "online-coffee-menu-three.vercel.app",
    fw: "Next.js",
    siteLang: "fa",
  },
  {
    n: 8,
    name: { fa: "نُوا", en: "Nova" },
    tag: { fa: "خانه‌ی مد معاصر زنانه", en: "Contemporary womenswear" },
    desc: {
      fa: "نُوا؛ تجربه‌ای تحریریه‌ای از خرید مد زنانه. کالکشن‌های معاصر، شومیز، شلوار، کت و پالتو، روسری و ست‌های لباس با روایتی مینیمال و جسورانه.",
      en: "Nova — an editorial experience for women's fashion: contemporary collections, blouses, trousers, coats, scarves and sets told with a minimal, bold narrative.",
    },
    cat: { fa: "مد زنانه", en: "Womenswear" },
    url: "https://nova-fashion-ecommerce.vercel.app/",
    slug: "nova-fashion-ecommerce.vercel.app",
    fw: "Next.js",
    siteLang: "fa",
  },
  {
    n: 9,
    name: { fa: "ورد", en: "Word" },
    tag: { fa: "فروشگاه آنلاین پوشاک زنانه", en: "Women's clothing store" },
    desc: {
      fa: "ورد — فروشگاه آنلاین پوشاک زنانه؛ شومیز، شلوار، تاپ، کت و پالتو، روسری و ست‌های هماهنگ برای استایل روزمره.",
      en: "Word — an online women's clothing store: blouses, trousers, tops, coats, scarves and coordinated sets for everyday style.",
    },
    cat: { fa: "پوشاک", en: "Apparel" },
    url: "https://word-ecommerce.vercel.app/",
    slug: "word-ecommerce.vercel.app",
    fw: "React",
    siteLang: "fa",
  },
  {
    n: 10,
    name: { fa: "اوج‌ابزار", en: "Owj Abzar" },
    tag: { fa: "فروشگاه ابزار حرفه‌ای", en: "Professional tools" },
    desc: {
      fa: "فروشگاه تخصصی ابزار حرفه‌ای؛ ابزار درست برای کار واقعی. دیالت، میلواکی، بوش و ماکیتا با مشاوره‌ی تخصصی و اطلاعات فنی دقیق.",
      en: "A specialist store for professional tools — the right tool for real work. DeWalt, Milwaukee, Bosch and Makita with expert advice and precise technical data.",
    },
    cat: { fa: "ابزار", en: "Tools & Hardware" },
    url: "https://owjabzar.vercel.app/",
    slug: "owjabzar.vercel.app",
    fw: "Next.js",
    siteLang: "fa",
  },
  {
    n: 11,
    name: { fa: "FORM", en: "FORM" },
    tag: { fa: "تجهیزات ورزشی پرمیوم", en: "Premium sports equipment" },
    desc: {
      fa: "تجهیزات ورزشی پرمیوم، لوازم تناسب اندام و ابزار تمرین برای بالا بردن کیفیت هر جلسه‌ی تمرین و هر دستاورد.",
      en: "Premium sports equipment, fitness accessories and training essentials designed to elevate every workout, every movement, and every achievement.",
    },
    cat: { fa: "ورزشی", en: "Sportswear" },
    url: "https://premium-sports-e-commerce-design-one.vercel.app/",
    slug: "premium-sports-e-commerce-design-one.vercel.app",
    fw: "Next.js",
    siteLang: "en",
  },
  {
    n: 12,
    name: { fa: "VESPER", en: "VESPER" },
    tag: { fa: "خانه‌ی مد لوکس آرام", en: "A house of quiet luxury" },
    desc: {
      fa: "ویسپر؛ خانه‌ی مد معاصر وفادار به لوکسِ آرام — کت‌های حجمی، خیاطی مدرن و قطعات اساسی، ساخته‌شده فراتر از یک فصل.",
      en: "Vesper is a contemporary fashion house devoted to quiet luxury: sculpted coats, modern tailoring and considered essentials, made to be worn beyond a season.",
    },
    cat: { fa: "مد لوکس", en: "Quiet Luxury" },
    url: "https://luxury-fashion-ecommerce-pied.vercel.app/",
    slug: "luxury-fashion-ecommerce-pied.vercel.app",
    fw: "Next.js",
    siteLang: "en",
  },
  {
    n: 13,
    name: { fa: "کلینیک بهشت", en: "Behesht Clinic" },
    tag: { fa: "پوست، مو و زیبایی", en: "Skin, hair & aesthetics" },
    desc: {
      fa: "کلینیک پوست، مو و زیبایی بهشت در غرب تهران؛ مشاوره‌ی تخصصی و خدمات جوانسازی پوست، لیزر، بوتاکس، فیلر، مزوتراپی و پی‌آرپی.",
      en: "Skin, hair and beauty clinic in western Tehran — specialist consultation and treatments: rejuvenation, laser, botox, filler, mesotherapy and PRP.",
    },
    cat: { fa: "سلامت و زیبایی", en: "Aesthetics Clinic" },
    url: "https://behesht-clinic.vercel.app/",
    slug: "behesht-clinic.vercel.app",
    fw: "Next.js",
    siteLang: "fa",
  },
  {
    n: 14,
    name: { fa: "ماناپول", en: "Manapool" },
    tag: { fa: "خدمات مالی و آموزش معامله", en: "Financial services" },
    desc: {
      fa: "ماناپول؛ مسیر حرفه‌ای معامله‌گری. دوره‌ها، نقشه‌ی راه و کتابخانه‌ی دانش برای ساختن استقلال مالی.",
      en: "Manapool — design your trading career. Courses, roadmaps and a knowledge library to build your financial freedom.",
    },
    cat: { fa: "خدمات مالی", en: "Fintech" },
    url: "https://manapool-kappa.vercel.app/",
    slug: "manapool-kappa.vercel.app",
    fw: "React",
    siteLang: "en",
  },
  {
    n: 15,
    name: { fa: "نیروگاه خورشیدی", en: "Solar Dashboard" },
    tag: { fa: "داشبورد پایش نیروگاه", en: "Power plant monitoring" },
    desc: {
      fa: "مفهوم داشبورد وب برای پایش نیروگاه خورشیدی؛ تمرکز بر نمایش داده، معماری اطلاعات و رابط مدیریتی شهودی.",
      en: "A web dashboard concept for monitoring a solar power plant — production data, charts and an intuitive operator interface.",
    },
    cat: { fa: "انرژی", en: "Energy" },
    url: "https://solar-power-plant-lake.vercel.app/",
    slug: "solar-power-plant-lake.vercel.app",
    fw: "React",
    siteLang: "en",
  },
];

/** پروژه‌های شاخص — شرح برگرفته از رزومه */
export const featuredNs = [14, 15, 13, 2];

export const skillGroups: { title: Bi; code: string; items: string[] }[] = [
  {
    title: { fa: "فرانت‌اند", en: "Frontend" },
    code: "FRONTEND",
    items: ["JavaScript", "React", "Next.js", "CSS", "HTML", "Bootstrap", "jQuery"],
  },
  {
    title: { fa: "بک‌اند و داده", en: "Backend / Data" },
    code: "BACKEND / DATA",
    items: ["Node.js", "Python", "Django", "ASP.NET", "MySQL", "SQL Server", "REST API", "Strapi"],
  },
  {
    title: { fa: "هوش مصنوعی", en: "AI / Vision" },
    code: "AI / VISION",
    items: ["PyTorch", "OpenCV", "Image Processing"],
  },
];

export const experiences = [
  {
    role: { fa: "توسعه‌دهنده‌ی فول‌استک", en: "Full-Stack Developer" },
    company: "Cipherbull Team",
    place: { fa: "مشهد، خراسان رضوی", en: "Mashhad, Razavi Khorasan" },
    from: "Apr 2026",
    to: "Present",
    fromFa: "آوریل ۲۰۲۶",
    toFa: "تاکنون",
    bullets: [
      {
        fa: "توسعه‌ی وب اپلیکیشن‌های مقیاس‌پذیر و امن فروشگاهی با Next.js، React، Node.js و Strapi.",
        en: "Full-stack development of scalable, secure e-commerce applications with Next.js, React, Node.js and Strapi.",
      },
      {
        fa: "طراحی و بهینه‌سازی معماری پایگاه‌داده‌های رابطه‌ای و NoSQL برای محصول، موجودی و سفارش‌ها.",
        en: "Design and optimisation of relational and NoSQL database architectures for products, inventory and orders.",
      },
      {
        fa: "ساخت پنل ادمین برای مدیریت محصول، موجودی، سفارش، دسته‌بندی، محتوا و گزارش‌های عملیاتی.",
        en: "Admin dashboards for products, inventory, orders, categories, content and operational reports.",
      },
      {
        fa: "پیاده‌سازی رابط‌های RESTful و اتصال بی‌درز فرانت‌اند و بک‌اند.",
        en: "Development and integration of RESTful APIs with seamless frontend-to-backend communication.",
      },
      {
        fa: "بهینه‌سازی عملکرد با SSR و SSG، بهبود سئو و کاهش زمان بارگذاری.",
        en: "Performance optimisation through SSR and SSG rendering strategies, plus SEO and load-time improvements.",
      },
      {
        fa: "همکاری تیمی با طراحان و توسعه‌دهندگان برای تبدیل نیاز کسب‌وکار به محصول.",
        en: "Cross-functional collaboration with designers and stakeholders to turn business requirements into product.",
      },
    ],
  },
  {
    role: { fa: "توسعه‌دهنده‌ی فول‌استک", en: "Full-Stack Developer" },
    company: "Faratek Data Processing",
    place: { fa: "مشهد، خراسان رضوی", en: "Mashhad, Razavi Khorasan" },
    from: "Jun 2024",
    to: "Aug 2026",
    fromFa: "ژوئن ۲۰۲۴",
    toFa: "اوت ۲۰۲۶",
    bullets: [
      {
        fa: "توسعه و نگهداری پلتفرم‌های اختصاصی فروشگاهی متناسب با نیاز هر کسب‌وکار.",
        en: "Development and maintenance of dedicated e-commerce platforms tailored to each business.",
      },
      {
        fa: "خودکارسازی فرآیندهای داخلی با نرم‌افزارهای سفارشی و بهبود کارایی عملیات.",
        en: "Business process automation with custom software that streamlines internal operations.",
      },
      {
        fa: "معماری رویدادمحور با .NET برای ماژولار بودن سیستم و توسعه‌ی آسان ماژول‌های جدید.",
        en: "Event-driven architecture with .NET for modularity, scalable workflows and easy integration of new modules.",
      },
      {
        fa: "یکپارچه‌سازی سامانه‌های داخلی با سرویس‌ها و API های جانبی.",
        en: "Third-party integrations between internal systems and external services, resolving data-exchange issues.",
      },
      {
        fa: "توسعه‌ی اپلیکیشن‌های اندروید متصل به پلتفرم فروشگاهی.",
        en: "Android application development integrated with the e-commerce platform.",
      },
      {
        fa: "توسعه‌ی داشبوردهای مدیریت فروشگاه با Next.js و React و بهینه‌سازی پایگاه‌داده.",
        en: "Store-management dashboards built with Next.js and React, plus schema extensions and database optimisation.",
      },
    ],
  },
];

export const labs = [
  {
    n: 1,
    name: {
      fa: "تشخیص زبان اشاره با پردازش تصویر",
      en: "Sign language recognition with image processing",
    },
    meta: "Islamic Azad University · Apr 2025",
    note: {
      fa: "تشخیص حروف الفبا از روی حرکات دست با پردازش تصویر و یادگیری ماشین.",
      en: "Recognising alphabet letters from hand gestures using image processing and machine learning.",
    },
    url: "",
  },
  {
    n: 2,
    name: {
      fa: "پردازش پلاک خودرو از تصویر",
      en: "Vehicle licence-plate processing",
    },
    meta: "Islamic Azad University · Apr 2025",
    note: {
      fa: "بهبود استخراج ارقام و حروف پلاک از تصاویر با کیفیت‌های مختلف.",
      en: "Improving extraction of plate characters from images of varying quality.",
    },
    url: "",
  },
  {
    n: 3,
    name: { fa: "فروشگاه قهوه‌ی آمنج", en: "Amanj Coffee store" },
    meta: "amanjcoffee.com · May 2026",
    note: {
      fa: "پلتفرم فروشگاهی قهوه‌ی تازه‌برشته، تجهیزات دم‌آوری و ابزار استخراج.",
      en: "An e-commerce platform for freshly roasted coffee, brewing equipment and extraction tools.",
    },
    url: "https://amanjcoffee.com/",
  },
  {
    n: 4,
    name: { fa: "تجربه‌ی سه‌بعدی وب با Three.js", en: "Interactive 3D web with Three.js" },
    meta: "amanj-blackhole.vercel.app · Aug 2026",
    note: {
      fa: "تجربه‌ی غوطه‌ور سه‌بعدی با WebGL، افکت‌های پویا و تعامل‌های بلادرنگ.",
      en: "An immersive 3D experience with WebGL, dynamic visual effects and real-time interaction.",
    },
    url: "https://amanj-blackhole.vercel.app/",
  },
];
