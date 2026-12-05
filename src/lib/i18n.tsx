import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Lang = "fa" | "en";

const dict = {
  fa: {
    meta: {
      title: "محمدرضا پرهیزکار — توسعه‌دهنده فول‌استک | پورتفولیو",
      desc: "پورتفولیوی محمدرضا پرهیزکار، توسعه‌دهنده فول‌استک در مشهد؛ ۱۵ پروژه‌ی وب منتشرشده، رزومه، مهارت‌ها و نمونه‌کار.",
    },
    nav: {
      home: "صفحه‌ی اصلی",
      work: "کارها",
      focus: "نمایشگاه",
      profile: "پروفایل",
      experience: "تجربه",
      contact: "تماس",
    },
    cta: "همکاری",
    skip: "رفتن به پروژه‌ها",
    loading: "در حال بارگذاری",
    hero: {
      eyebrow: "وضعیت",
      available: "در دسترس برای همکاری",
      cta: "دیدن نمونه‌کارها",
      ghost: "تماس با من",
      role: "توسعه‌دهنده‌ی فول‌استک",
      stack: "REACT · NEXT.JS · NODE.JS · PYTHON",
      quote:
        "«توسعه‌دهنده‌ی فول‌استک با بیش از سه سال تجربه در ساخت وب‌اپلیکیشن‌های واکنش‌گرا و رابط‌های کاربری پویا.»",
      scroll: "پایین بروید",
      works: "۰۱ — ۱۵ پروژه‌ی منتخب",
      stats: [
        {
          label: "EXPERIENCE",
          big: { fa: "۳+", en: "3+" },
          sub: { fa: "سال تجربه‌ی توسعه‌ی وب", en: "سال توسعه‌ی وب" },
        },
        {
          label: "SHIPPED",
          big: { fa: "۱۵", en: "15" },
          sub: { fa: "پروژه‌ی منتشرشده", en: "پروژه‌ی منتشرشده" },
        },
        {
          label: "DISCIPLINE",
          big: { fa: "فول‌استک", en: "Full-Stack" },
          sub: { fa: "فرانت‌اند و بک‌اند", en: "فرانت‌اند و بک‌اند" },
        },
        {
          label: "BASED IN",
          big: { fa: "مشهد، ایران", en: "Mashhad, Iran" },
          sub: { fa: "خراسان رضوی", en: "Razavi Khorasan" },
        },
      ],
    },
    work: {
      code: "SECTION 01",
      label: "SELECTED WORK — 15 PROJECTS",
      title: "کارهای انتخابی",
      intro:
        "پانزده پروژه‌ی وب که به‌صورت زنده منتشر شده‌اند — سازمانی، فروشگاهی، رزرواسیون، فین‌تک و داشبورد انرژی. نشانگر را روی هر ردیف ببرید.",
      idleNum: "۱۵",
      idleHint: "نشانگر را روی هر ردیف ببرید تا پلاک فیروزه‌ایِ پروژه باز شود.",
      rail: "ایندکس",
      open: "باز کردن",
    },
    focus: {
      code: "SECTION 02",
      label: "IN FOCUS — FEATURED",
      title: "در کانون توجه",
      intro: "چهار پروژه‌ای که در رزومه با جزئیات بیشتری آمده‌اند؛ شرح و لینک زنده‌ی آن‌ها.",
      cta: "بازدید از پروژه",
      archive: "مشاهده‌ی هر ۱۵ پروژه",
    },
    profile: {
      code: "SECTION 03",
      label: "PROFILE",
      title: "درباره من",
      intro:
        "رزومه‌ی کامل، مهارت‌ها، تحصیلات و اطلاعات فردی — به همان ترتیبی که در CV آمده است.",
      caption: "فیروزه‌ی نیشابور — خراسان رضوی",
      blocks: {
        summary: { code: "SUMMARY", label: "خلاصه‌ی حرفه‌ای" },
        skills: { code: "SKILLS", label: "مهارت‌ها" },
        education: { code: "EDUCATION", label: "تحصیلات" },
        personal: { code: "PERSONAL", label: "اطلاعات فردی" },
      },
      summary:
        "توسعه‌دهنده‌ی فول‌استک با بیش از سه سال تجربه در ساخت وب‌اپلیکیشن‌های واکنش‌گرا و رابط‌های کاربری پویا. مسلط به جاوااسکریپت، React، Next.js، Node.js و پایتون؛ با تجربه‌ی همکاری نزدیک در تیم‌های چندتخصصی برای عرضه‌ی راه‌حل‌های نوآورانه‌ای که تجربه‌ی کاربری را ارتقا دهند و کسب‌وکار را جلو ببرند. عاشق به‌روز ماندن در فناوری‌های روز دنیا و یادگیری مستمر در محیط‌های پرشتاب.",
      quote:
        "“Adept at collaborating with cross-functional teams to deliver innovative solutions that enhance user experience and drive business success.”",
      facts: {
        degree: { k: "مقطع", v: "کارشناسی مهندسی نرم‌افزار" },
        branch: { k: "گرایش", v: "Web Development — توسعه‌ی وب" },
        school: { k: "دانشگاه", v: "دانشگاه آزاد اسلامی، مشهد" },
        gpa: { k: "معدل", v: "۱۶.۵ از ۲۰" },
        period: { k: "بازه‌ی تحصیل", v: "ژانویه ۲۰۲۰ — مه ۲۰۲۶" },
        language: { k: "زبان انگلیسی", v: "Upper Intermediate — متوسط به بالا" },
        birth: { k: "تاریخ تولد", v: "۱۳۷۹/۱۱/۲۰" },
        marital: { k: "وضعیت تأهل", v: "متأهل" },
        military: { k: "خدمت وظیفه", v: "معاف" },
      },
    },
    experience: {
      code: "SECTION 04",
      label: "WORK EXPERIENCE",
      title: "تجربه‌ی کاری",
      intro:
        "دو شرکت، دو نوع چالش؛ از ساخت پنل ادمین و فروشگاه تا معماری رویدادمحور و یکپارچه‌سازی سرویس‌ها.",
      history: "سوابق شغلی",
      period: "۲۰۲۴ — ۲۰۲۶",
    },
    lab: {
      code: "SECTION 05",
      label: "LAB / ACADEMIC",
      title: "پروژه‌های آزمایشگاهی",
      intro:
        "پروژه‌های دانشگاهی و شخصی در حوزه‌ی پردازش تصویر، هوش مصنوعی و وب سه‌بعدی.",
      open: "باز کردن",
    },
    contact: {
      code: "SECTION 06",
      label: "GET IN TOUCH",
      title: "بیایید صحبت کنیم",
      intro:
        "برای همکاری در پروژه‌های فرانت‌اند و فول‌استک، فرصت شغلی یا گفت‌وگوی فنی در خدمتم.",
      email: "ایمیل",
      phone: "تلفن",
      location: "موقعیت",
      city: "مشهد، خراسان رضوی، ایران",
      copyHint: "برای کپی کلیک کنید",
      copied: "کپی شد ✓",
      mailCta: "ارسال ایمیل",
      callCta: "تماس تلفنی",
      caption: "کاشی فیروزه‌ای — لعاب نیشابور",
      rights: "© ۲۰۲۶ محمدرضا پرهیزکار",
      stack: "REACT · NEXT.JS · NODE.JS · FRAMER MOTION",
      top: "بازگشت به بالا",
    },
    strip: { city: "مشهد — ایران", tz: "UTC+03:30" },
  },

  en: {
    meta: {
      title: "Mohammad Reza Parhizkar — Full-Stack Developer | Portfolio",
      desc: "Portfolio of Mohammad Reza Parhizkar, a full-stack developer based in Mashhad, Iran — 15 shipped web projects, résumé, skills and case studies.",
    },
    nav: {
      home: "Home",
      work: "Work",
      focus: "Focus",
      profile: "Profile",
      experience: "Experience",
      contact: "Contact",
    },
    cta: "Let's talk",
    skip: "Skip to projects",
    loading: "Loading",
    hero: {
      eyebrow: "STATUS",
      available: "Available for work",
      cta: "See the work",
      ghost: "Get in touch",
      role: "Full-Stack Developer",
      stack: "REACT · NEXT.JS · NODE.JS · PYTHON",
      quote:
        "“Results-driven Full-Stack Developer with over 3 years of experience in building responsive web applications and dynamic user interfaces.”",
      scroll: "Scroll",
      works: "01 — 15 SELECTED WORKS",
      stats: [
        {
          label: "EXPERIENCE",
          big: { fa: "۳+", en: "3+" },
          sub: { fa: "سال توسعه‌ی وب", en: "years building for the web" },
        },
        {
          label: "SHIPPED",
          big: { fa: "۱۵", en: "15" },
          sub: { fa: "پروژه‌ی منتشرشده", en: "published projects" },
        },
        {
          label: "DISCIPLINE",
          big: { fa: "فول‌استک", en: "Full-Stack" },
          sub: { fa: "فرانت‌اند و بک‌اند", en: "frontend & backend" },
        },
        {
          label: "BASED IN",
          big: { fa: "مشهد، ایران", en: "Mashhad, Iran" },
          sub: { fa: "خراسان رضوی", en: "Razavi Khorasan" },
        },
      ],
    },
    work: {
      code: "SECTION 01",
      label: "SELECTED WORK — 15 PROJECTS",
      title: "Selected Work",
      intro:
        "Fifteen live web products — workplace SaaS, e-commerce, hospitality, fintech and energy dashboards. Hover any row to open its plate.",
      idleNum: "15",
      idleHint: "Hover a row to reveal the turquoise plate of that project.",
      rail: "Index",
      open: "Open",
    },
    focus: {
      code: "SECTION 02",
      label: "IN FOCUS — FEATURED",
      title: "In Focus",
      intro:
        "Four projects described in more depth in the résumé — the story and the live link for each.",
      cta: "Visit project",
      archive: "See all 15 projects",
    },
    profile: {
      code: "SECTION 03",
      label: "PROFILE",
      title: "About me",
      intro:
        "Full résumé, skills, education and personal details — in the same order as the CV.",
      caption: "NISHAPUR TURQUOISE — RAZAVI KHORASAN",
      blocks: {
        summary: { code: "SUMMARY", label: "Profile summary" },
        skills: { code: "SKILLS", label: "Skills" },
        education: { code: "EDUCATION", label: "Education" },
        personal: { code: "PERSONAL", label: "Personal" },
      },
      summary:
        "Results-driven Full-Stack Developer with over 3 years of experience in building responsive web applications and dynamic user interfaces. Proficient in JavaScript, React, Next.js, Node.js and Python, adept at collaborating with cross-functional teams to deliver innovative solutions that enhance user experience and drive business success. Passionate about staying up to date with industry trends, I thrive in fast-paced environments and am committed to continuous learning.",
      quote:
        "“Passionate about staying up-to-date with industry trends and best practices, I thrive in fast-paced environments.”",
      facts: {
        degree: { k: "Degree", v: "B.Sc. Software Engineering" },
        branch: { k: "Branch", v: "Web Development" },
        school: { k: "Institute", v: "Islamic Azad University, Mashhad" },
        gpa: { k: "GPA", v: "16.5 / 20" },
        period: { k: "Period", v: "Jan 2020 — May 2026" },
        language: { k: "English", v: "Upper Intermediate" },
        birth: { k: "Date of birth", v: "2001-02-09" },
        marital: { k: "Marital status", v: "Married" },
        military: { k: "Military service", v: "Exemption" },
      },
    },
    experience: {
      code: "SECTION 04",
      label: "WORK EXPERIENCE",
      title: "Experience",
      intro:
        "Two companies, two kinds of challenge — from admin panels and storefronts to event-driven architecture and third-party integration.",
      history: "Work history",
      period: "2024 — 2026",
    },
    lab: {
      code: "SECTION 05",
      label: "LAB / ACADEMIC",
      title: "Lab & academic",
      intro:
        "University and personal projects in image processing, computer vision and real-time 3D on the web.",
      open: "Open",
    },
    contact: {
      code: "SECTION 06",
      label: "GET IN TOUCH",
      title: "Let's talk",
      intro:
        "Available for frontend and full-stack collaborations, full-time roles, or simply a technical conversation.",
      email: "Email",
      phone: "Phone",
      location: "Location",
      city: "Mashhad, Razavi Khorasan, Iran",
      copyHint: "Click to copy",
      copied: "Copied to clipboard ✓",
      mailCta: "Send an email",
      callCta: "Call now",
      caption: "TURQUOISE KASHI — NISHAPUR GLAZE",
      rights: "© 2026 Mohammad Reza Parhizkar",
      stack: "REACT · NEXT.JS · NODE.JS · FRAMER MOTION",
      top: "Back to top",
    },
    strip: { city: "MASHHAD — IRAN", tz: "UTC+03:30" },
  },
};

export type Dict = typeof dict.fa;

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dict;
  dir: "rtl" | "ltr";
};

const LangCtx = createContext<Ctx | null>(null);

const readInitial = (): Lang => {
  try {
    const saved = window.localStorage.getItem("mrp-lang");
    if (saved === "en" || saved === "fa") return saved;
  } catch {
    /* storage unavailable */
  }
  return "fa";
};

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readInitial);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem("mrp-lang", l);
    } catch {
      /* storage unavailable */
    }
  }, []);

  const dir = lang === "fa" ? "rtl" : "ltr";

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = dir;
    document.title = dict[lang].meta.title;
    const d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute("content", dict[lang].meta.desc);
    const og = document.querySelector('meta[property="og:title"]');
    if (og) og.setAttribute("content", dict[lang].meta.title);
    const ogd = document.querySelector('meta[property="og:description"]');
    if (ogd) ogd.setAttribute("content", dict[lang].meta.desc);
  }, [lang, dir]);

  const value = useMemo<Ctx>(
    () => ({ lang, setLang, t: dict[lang], dir }),
    [lang, setLang],
  );

  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>;
}

export function useLang(): Ctx {
  const ctx = useContext(LangCtx);
  if (!ctx) throw new Error("useLang must be used inside <LangProvider>");
  return ctx;
}
