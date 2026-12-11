import type { Language } from "@/i18n/translations";

/**
 * Homepage copy. Voice: two founders talking plainly about what they make.
 *
 * Rules for editing:
 * - Every claim needs a specific (a project, a number, a name). No adjectives doing the work.
 * - Never invent clients, metrics or testimonials. Unknowns stay as `[TODO: …]` and are listed
 *   in REDESIGN_NOTES.md so they get filled in with real content.
 * - Prices are NOT written here: they come from PACKAGE_PRICING_JOD so the homepage can never
 *   disagree with the project estimator. Use {basic} {business} {complete} placeholders.
 */

export type WorkId = "letsBake" | "nextauraFit" | "arzanaArabia" | "alKamal" | "tasweq";

type Copy = {
  meta: { title: string; description: string };
  nav: {
    skip: string;
    home: string;
    work: string;
    services: string;
    studio: string;
    founders: string;
    faq: string;
    contact: string;
    start: string;
    menu: string;
    close: string;
  };
  hero: {
    title: string;
    lede: string;
    primary: string;
    secondary: string;
    note: string;
    caption: string;
  };
  work: {
    heading: string;
    intro: string;
    caseLabel: string;
    caseTitle: string;
    problemLabel: string;
    problem: string;
    builtLabel: string;
    built: string[];
    stackLabel: string;
    stack: string;
    outcomeLabel: string;
    outcome: string;
    visit: string;
    desktopAlt: string;
    mobileAlt: string;
    moreHeading: string;
    projects: Record<Exclude<WorkId, "letsBake">, { kind: string; summary: string; alt: string }>;
    opensNewTab: string;
  };
  services: {
    heading: string;
    intro: string;
    items: { title: string; body: string; proof: string }[];
    pricingHeading: string;
    pricingNote: string;
    packages: { basic: string[]; business: string[]; complete: string[] };
    currency: string;
    pricingCta: string;
  };
  studio: {
    heading: string;
    body: string[];
    processHeading: string;
    steps: { title: string; body: string }[];
    stackHeading: string;
  };
  founders: {
    heading: string;
    intro: string;
    people: Record<"mohannad" | "moayad", { role: string; bio: string; more: string }>;
  };
  faq: { heading: string; items: { q: string; a: string }[] };
  reviews: { prompt: string; promptBody: string; open: string; close: string };
  contact: {
    heading: string;
    body: string;
    primary: string;
    whatsapp: string;
    emailLabel: string;
    whatsappLabel: string;
    location: string;
  };
  footer: {
    tagline: string;
    colophon: string;
    visits: string;
    navHeading: string;
    elsewhere: string;
    founderPages: string;
  };
};

const en: Copy = {
  meta: {
    title: "NextAura AI — websites, AI assistants and business software · Amman",
    description:
      "A two-founder studio in Amman building websites, online stores, Arabic/English AI assistants, CRMs and automation for businesses in Jordan and the UAE.",
  },
  nav: {
    skip: "Skip to content",
    home: "NextAura AI, back to top",
    work: "Work",
    services: "Services",
    studio: "Studio",
    founders: "Founders",
    faq: "FAQ",
    contact: "Contact",
    start: "Start a project",
    menu: "Menu",
    close: "Close",
  },
  hero: {
    title:
      "We build websites, AI assistants and business software for companies in Jordan and the UAE.",
    lede: "Company sites, online stores, AI chat assistants, CRMs and admin dashboards. We're two founders in Amman, so when you message us you're talking to the people who write the code.",
    primary: "Start a project",
    secondary: "Message us on WhatsApp",
    note: "Arabic or English, whichever you prefer.",
    caption: "Let's Bake, built for Thimar Al-Rabie. More about it below.",
  },
  work: {
    heading: "Recent work",
    intro: "{count} sites, all live. Click through: they're real, and you can use them.",
    caseLabel: "Case study · E-commerce · Jordan",
    caseTitle: "Let's Bake: one site for home bakers and wholesale buyers",
    problemLabel: "The problem",
    problem:
      "Thimar Al-Rabie sells baking ingredients to two very different customers: people baking at home, and bakeries, cafés and sweet shops buying in bulk. [TODO: how they sold before the site — WhatsApp, Instagram, distributors — and what wasn't working.]",
    builtLabel: "What we built",
    built: [
      "A product catalogue in Arabic and English, in 9 categories",
      "Recipes and short reels that show the products being used",
      "A wholesale pricing request form for bakeries and cafés",
      "WhatsApp ordering and a “where to buy” page",
      "An admin area for products and incoming requests",
    ],
    stackLabel: "Stack",
    stack: "Hosted on Vercel. [TODO: confirm the rest of the stack — framework, database, CMS.]",
    outcomeLabel: "What changed",
    outcome:
      "[TODO: real outcome — e.g. wholesale requests per month since launch, time from brief to launch.]",
    visit: "Open Let's Bake",
    desktopAlt:
      "Let's Bake homepage on desktop: “Everything for Baking & Pastry”, with buttons to explore products and request wholesale pricing.",
    mobileAlt: "Let's Bake homepage on a phone.",
    moreHeading: "Also live",
    projects: {
      nextauraFit: {
        kind: "Our own product · AI fitness",
        summary:
          "An AI personal trainer that writes workout and nutrition plans and adjusts them as you log progress. Started as a graduation project at Zarqa University and took one academic year. FastAPI, RAG, Supabase, React.",
        alt: "NextAura FIT homepage: “Your next chapter. A healthier you.”",
      },
      arzanaArabia: {
        kind: "Company site · Saudi Arabia",
        summary:
          "Bilingual site for a Saudi engineering company working on power distribution, critical power and modular infrastructure.",
        alt: "Arzana Arabia homepage: “Engineering Solutions for Power and Critical Infrastructure”.",
      },
      alKamal: {
        kind: "Restaurant · Rusaifa, Zarqa",
        summary:
          "Arabic-first site for a breakfast restaurant: menu, most-ordered dishes, ordering and directions.",
        alt: "Al Kamal Restaurant homepage in Arabic, with a photo of bread and hummus.",
      },
      tasweq: {
        kind: "Storefront · Jordan",
        summary:
          "Arabic storefront for Instagram growth packages (followers, views, likes) with prices in Jordanian dinars.",
        alt: "Tasweq homepage in Arabic: “Grow your presence on Instagram”.",
      },
    },
    opensNewTab: "(opens in a new tab)",
  },
  services: {
    heading: "What we make",
    intro: "Three kinds of work. Most projects mix two of them.",
    items: [
      {
        title: "Websites and online stores",
        body: "Company sites, landing pages, catalogues and shops in Arabic and English. Quick to load on a phone, easy for your team to update.",
        proof: "Let's Bake, Al Kamal, Arzana Arabia",
      },
      {
        title: "AI assistants",
        body: "Chat assistants that answer from your own documents, prices and policies instead of guessing. The one in the corner of this page is ours; ask it something.",
        proof: "RAG, LLM APIs, Arabic and English",
      },
      {
        title: "Business systems and automation",
        body: "CRMs, admin dashboards, booking systems, and the glue that moves data between them so nobody retypes a spreadsheet.",
        proof: "Supabase, FastAPI, third-party APIs",
      },
    ],
    pricingHeading: "What it costs",
    pricingNote:
      "These are the same ranges our project estimator uses. Need it within a week? Rush delivery costs a little more.",
    packages: {
      basic: ["Website", "A landing page or small company site."],
      business: [
        "Website + admin",
        "Products, offers, bookings or a gallery you can edit yourself.",
      ],
      complete: ["Complete system", "Logins, a database, integrations, AI features."],
    },
    currency: "JOD",
    pricingCta: "Get an estimate for your project",
  },
  studio: {
    heading: "How we work",
    body: [
      "NextAura is Mohannad Abuayyash and Muayid Rabah. We both studied artificial intelligence at Zarqa University, and we run the studio from Amman.",
      "There's no sales team and no hand-off. The two of us scope the project, design it, write the code and answer your messages.",
    ],
    processHeading: "Four steps, no surprises",
    steps: [
      {
        title: "Talk",
        body: "A call or a WhatsApp thread. We ask what's slowing the business down, not which features you want.",
      },
      {
        title: "Agree the scope",
        body: "We write down what we'll build, the price and the delivery date before we start.",
      },
      {
        title: "Build in the open",
        body: "You get a preview link and see the work as it happens, not in one big reveal at the end.",
      },
      {
        title: "Launch and stay",
        body: "We put it live on your domain, fix what real users find, and stay around for changes.",
      },
    ],
    stackHeading: "What we build with",
  },
  founders: {
    heading: "The two of us",
    intro: "You'll talk to both of us during a project.",
    people: {
      mohannad: {
        role: "Founder & CEO · product, backend, AI",
        bio: "Runs the projects and writes most of the backend: databases, APIs, integrations, and the AI features that sit on top of them.",
        more: "More about Mohannad",
      },
      moayad: {
        role: "Co-founder · AI engineering",
        bio: "Builds the AI parts: RAG assistants, LLM integrations, computer vision, and the machine-learning APIs behind NextAura FIT.",
        more: "More about Muayid",
      },
    },
  },
  faq: {
    heading: "Questions people actually ask",
    items: [
      {
        q: "How much does a website cost?",
        a: "From {basic} JOD for a small company site, {business} JOD for a site with an admin panel, and {complete} JOD for a full system with logins, a database and integrations. The estimator on our project page gives you a range for your exact features before you talk to us.",
      },
      {
        q: "How long does it take?",
        a: "You choose when you send the request: within one week (rush pricing), two weeks, three to four weeks, or flexible. If your scope doesn't fit the date, we'll say so straight away.",
      },
      {
        q: "Can you build an AI chatbot that speaks Arabic?",
        a: "Yes. We build assistants that answer from your own content (prices, policies, product lists) in Arabic and English. The assistant on this page works the same way.",
      },
      {
        q: "Can I update the site myself?",
        a: "With the Website + admin package or above, yes: products, prices, offers and images, without touching code. The basic package is meant for sites that rarely change.",
      },
      {
        q: "Do you work with clients outside Jordan?",
        a: "Yes. Arzana Arabia, one of the sites above, is a Saudi company. Calls, messages and handover all happen remotely, so the city doesn't matter much.",
      },
      {
        q: "What happens after launch?",
        a: "We help you put the site live on your own domain and stay available for fixes and changes. [TODO: confirm support terms — free bug-fix period, monthly maintenance price, who owns the hosting accounts.]",
      },
    ],
  },
  reviews: {
    prompt: "Worked with us?",
    promptBody: "Tell the next client how it went. Good or bad, it helps.",
    open: "Write a review",
    close: "Hide the form",
  },
  contact: {
    heading: "Tell us what you're trying to fix.",
    body: "Send a WhatsApp message, or fill in the project form. The form gives you a price range straight away, and we reply to every request.",
    primary: "Start a project",
    whatsapp: "WhatsApp us",
    emailLabel: "Email",
    whatsappLabel: "WhatsApp",
    location: "Amman, Jordan",
  },
  footer: {
    tagline: "A two-person software studio in Amman.",
    colophon: "Set in Fraunces and IBM Plex. Designed and built by us.",
    visits: "{count} visits since we started counting.",
    navHeading: "On this page",
    elsewhere: "Elsewhere",
    founderPages: "Founders",
  },
};

const ar: Copy = {
  meta: {
    title: "NextAura AI — مواقع ومساعدات ذكاء اصطناعي وأنظمة أعمال · عمّان",
    description:
      "استوديو صغير يديره مؤسسان في عمّان، نبني مواقع ومتاجر إلكترونية ومساعدات ذكاء اصطناعي بالعربية والإنجليزية وأنظمة CRM وأتمتة للشركات في الأردن والإمارات.",
  },
  nav: {
    skip: "انتقل إلى المحتوى",
    home: "NextAura AI، العودة إلى الأعلى",
    work: "أعمالنا",
    services: "الخدمات",
    studio: "الاستوديو",
    founders: "المؤسسان",
    faq: "أسئلة",
    contact: "تواصل",
    start: "ابدأ مشروعك",
    menu: "القائمة",
    close: "إغلاق",
  },
  hero: {
    title: "نبني مواقع ومساعدات ذكاء اصطناعي وأنظمة أعمال للشركات في الأردن والإمارات.",
    lede: "مواقع شركات، متاجر إلكترونية، مساعدات محادثة بالذكاء الاصطناعي، أنظمة CRM ولوحات تحكم. نحن مؤسسان في عمّان، وعندما تراسلنا فأنت تتحدث مع من يكتب الكود بنفسه.",
    primary: "ابدأ مشروعك",
    secondary: "راسلنا على واتساب",
    note: "بالعربية أو الإنجليزية، كما تفضّل.",
    caption: "موقع Let's Bake الذي بنيناه لشركة ثمار الربيع. التفاصيل في الأسفل.",
  },
  work: {
    heading: "أعمال حديثة",
    intro: "{count} مواقع، كلها تعمل الآن. افتحها وجرّبها بنفسك.",
    caseLabel: "دراسة حالة · تجارة إلكترونية · الأردن",
    caseTitle: "Let's Bake: موقع واحد لمن يخبز في البيت ولمن يشتري بالجملة",
    problemLabel: "المشكلة",
    problem:
      "تبيع ثمار الربيع مكوّنات الخبز والحلويات لنوعين مختلفين تمامًا من الزبائن: من يخبز في بيته، والمخابز والمقاهي ومحلات الحلويات التي تشتري بالجملة. [TODO: كيف كانوا يبيعون قبل الموقع — واتساب، إنستغرام، موزعين — وما الذي لم يكن ينجح.]",
    builtLabel: "ما بنيناه",
    built: [
      "كتالوج منتجات بالعربية والإنجليزية مقسّم إلى 9 فئات",
      "وصفات ومقاطع قصيرة تُظهر المنتجات أثناء الاستخدام",
      "نموذج لطلب أسعار الجملة للمخابز والمقاهي",
      "الطلب عبر واتساب وصفحة «أين تشتري»",
      "لوحة إدارة للمنتجات والطلبات الواردة",
    ],
    stackLabel: "التقنيات",
    stack:
      "مستضاف على Vercel. [TODO: تأكيد بقية التقنيات — إطار العمل، قاعدة البيانات، نظام إدارة المحتوى.]",
    outcomeLabel: "ما الذي تغيّر",
    outcome:
      "[TODO: نتيجة حقيقية — مثل عدد طلبات الجملة شهريًا منذ الإطلاق، أو المدة من الاتفاق حتى الإطلاق.]",
    visit: "افتح Let's Bake",
    desktopAlt:
      "الصفحة الرئيسية لموقع Let's Bake على الكمبيوتر: «كل ما تحتاجه للخبز والحلويات» مع أزرار لتصفح المنتجات وطلب أسعار الجملة.",
    mobileAlt: "الصفحة الرئيسية لموقع Let's Bake على الهاتف.",
    moreHeading: "مواقع أخرى تعمل الآن",
    projects: {
      nextauraFit: {
        kind: "منتجنا الخاص · لياقة بالذكاء الاصطناعي",
        summary:
          "مدرّب شخصي بالذكاء الاصطناعي يكتب خطط التمارين والتغذية ويعدّلها كلما سجّلت تقدّمك. بدأ مشروعَ تخرّج في جامعة الزرقاء واستغرق عامًا دراسيًا كاملًا. FastAPI وRAG وSupabase وReact.",
        alt: "الصفحة الرئيسية لـ NextAura FIT.",
      },
      arzanaArabia: {
        kind: "موقع شركة · السعودية",
        summary:
          "موقع بلغتين لشركة هندسية سعودية تعمل في توزيع الطاقة والطاقة الحرجة والبنية التحتية المعيارية.",
        alt: "الصفحة الرئيسية لموقع أرزانا العربية.",
      },
      alKamal: {
        kind: "مطعم · الرصيفة، الزرقاء",
        summary:
          "موقع عربي أولًا لمطعم فطور شعبي: المنيو، الأطباق الأكثر طلبًا، الطلب، والموقع على الخريطة.",
        alt: "الصفحة الرئيسية لمطعم الكمال: «فطور شعبي، على أصوله».",
      },
      tasweq: {
        kind: "متجر · الأردن",
        summary:
          "متجر عربي لباقات نمو إنستغرام (متابعون، مشاهدات، إعجابات) بأسعار بالدينار الأردني.",
        alt: "الصفحة الرئيسية لموقع تسويق: «نمّي حضورك على إنستغرام».",
      },
    },
    opensNewTab: "(يفتح في نافذة جديدة)",
  },
  services: {
    heading: "ماذا نصنع",
    intro: "ثلاثة أنواع من العمل، ومعظم المشاريع تجمع اثنين منها.",
    items: [
      {
        title: "مواقع ومتاجر إلكترونية",
        body: "مواقع شركات، صفحات هبوط، كتالوجات ومتاجر بالعربية والإنجليزية. سريعة على الهاتف، وسهلة التحديث لفريقك.",
        proof: "Let's Bake، مطعم الكمال، أرزانا العربية",
      },
      {
        title: "مساعدات ذكاء اصطناعي",
        body: "مساعدات محادثة تجيب من مستنداتك وأسعارك وسياساتك بدل التخمين. المساعد في زاوية هذه الصفحة من صنعنا؛ اسأله شيئًا.",
        proof: "RAG، واجهات نماذج اللغة، عربي وإنجليزي",
      },
      {
        title: "أنظمة أعمال وأتمتة",
        body: "أنظمة CRM، لوحات تحكم، أنظمة حجز، والربط الذي ينقل البيانات بينها حتى لا يعيد أحد كتابة جدول بيده.",
        proof: "Supabase، FastAPI، واجهات خارجية",
      },
    ],
    pricingHeading: "كم التكلفة",
    pricingNote:
      "هذه نفس النطاقات التي تستخدمها حاسبة المشاريع لدينا. تحتاجه خلال أسبوع؟ التسليم المستعجل يكلّف أكثر قليلًا.",
    packages: {
      basic: ["موقع", "صفحة هبوط أو موقع شركة صغير."],
      business: ["موقع مع لوحة تحكم", "منتجات أو عروض أو حجوزات أو معرض صور تعدّلها بنفسك."],
      complete: ["نظام متكامل", "تسجيل دخول، قاعدة بيانات، تكاملات، ميزات ذكاء اصطناعي."],
    },
    currency: "دينار",
    pricingCta: "احصل على تقدير لمشروعك",
  },
  studio: {
    heading: "كيف نعمل",
    body: [
      "NextAura هي مهند ومؤيد. درسنا الذكاء الاصطناعي في جامعة الزرقاء، وندير الاستوديو من عمّان.",
      "لا يوجد فريق مبيعات ولا تسليم بين أقسام. نحن الاثنان نحدد نطاق المشروع ونصممه ونكتب الكود ونرد على رسائلك.",
    ],
    processHeading: "أربع خطوات، بلا مفاجآت",
    steps: [
      {
        title: "نتحدث",
        body: "مكالمة أو محادثة واتساب. نسأل عمّا يبطئ عملك، لا عن قائمة الميزات التي تريدها.",
      },
      {
        title: "نتفق على النطاق",
        body: "نكتب ما سنبنيه والسعر وموعد التسليم قبل أن نبدأ.",
      },
      {
        title: "نبني أمامك",
        body: "تحصل على رابط معاينة وترى العمل وهو يتقدّم، لا مفاجأة واحدة كبيرة في النهاية.",
      },
      {
        title: "نطلق ونبقى",
        body: "ننشر الموقع على نطاقك، ونصلح ما يكتشفه المستخدمون الحقيقيون، ونبقى معك للتعديلات.",
      },
    ],
    stackHeading: "ما نبني به",
  },
  founders: {
    heading: "نحن الاثنان",
    intro: "ستتحدث معنا نحن الاثنين خلال المشروع.",
    people: {
      mohannad: {
        role: "المؤسس والرئيس التنفيذي · المنتج، الباكند، الذكاء الاصطناعي",
        bio: "يدير المشاريع ويكتب معظم الباكند: قواعد البيانات، الواجهات البرمجية، التكاملات، وميزات الذكاء الاصطناعي المبنية فوقها.",
        more: "المزيد عن مهند",
      },
      moayad: {
        role: "شريك مؤسس · هندسة الذكاء الاصطناعي",
        bio: "يبني أجزاء الذكاء الاصطناعي: مساعدات RAG، تكامل نماذج اللغة، الرؤية الحاسوبية، وواجهات التعلّم الآلي خلف NextAura FIT.",
        more: "المزيد عن مؤيد",
      },
    },
  },
  faq: {
    heading: "أسئلة يسألها الناس فعلًا",
    items: [
      {
        q: "كم تكلفة الموقع؟",
        a: "من {basic} دينار لموقع شركة صغير، و{business} دينار لموقع مع لوحة تحكم، و{complete} دينار لنظام متكامل بتسجيل دخول وقاعدة بيانات وتكاملات. حاسبة المشاريع في صفحة بدء المشروع تعطيك نطاقًا لميزاتك بالضبط قبل أن تتحدث معنا.",
      },
      {
        q: "كم يستغرق التنفيذ؟",
        a: "أنت تختار عند إرسال الطلب: خلال أسبوع (بسعر التسليم المستعجل)، أسبوعين، من ثلاثة إلى أربعة أسابيع، أو موعد مرن. إذا كان النطاق لا يناسب الموعد، نخبرك فورًا.",
      },
      {
        q: "هل تبنون روبوت محادثة يتكلم العربية؟",
        a: "نعم. نبني مساعدات تجيب من محتواك أنت (الأسعار، السياسات، قوائم المنتجات) بالعربية والإنجليزية. المساعد في هذه الصفحة يعمل بالطريقة نفسها.",
      },
      {
        q: "هل أستطيع تحديث الموقع بنفسي؟",
        a: "مع باقة «موقع مع لوحة تحكم» أو أعلى، نعم: المنتجات والأسعار والعروض والصور دون لمس الكود. الباقة الأساسية مخصّصة للمواقع التي نادرًا ما تتغير.",
      },
      {
        q: "هل تعملون مع عملاء خارج الأردن؟",
        a: "نعم. أرزانا العربية، أحد المواقع أعلاه، شركة سعودية. المكالمات والرسائل والتسليم كلها عن بُعد، فالمدينة لا تهم كثيرًا.",
      },
      {
        q: "ماذا يحدث بعد الإطلاق؟",
        a: "نساعدك على نشر الموقع على نطاقك الخاص ونبقى متاحين للإصلاحات والتعديلات. [TODO: تأكيد شروط الدعم — فترة إصلاح أخطاء مجانية، سعر الصيانة الشهرية، ومن يملك حسابات الاستضافة.]",
      },
    ],
  },
  reviews: {
    prompt: "عملت معنا؟",
    promptBody: "أخبر العميل القادم كيف كانت التجربة. جيدة أو سيئة، رأيك يفيد.",
    open: "اكتب تقييمًا",
    close: "إخفاء النموذج",
  },
  contact: {
    heading: "أخبرنا ما الذي تحاول إصلاحه.",
    body: "أرسل رسالة على واتساب، أو املأ نموذج المشروع. النموذج يعطيك نطاق سعر فورًا، ونرد على كل طلب.",
    primary: "ابدأ مشروعك",
    whatsapp: "راسلنا على واتساب",
    emailLabel: "البريد",
    whatsappLabel: "واتساب",
    location: "عمّان، الأردن",
  },
  footer: {
    tagline: "استوديو برمجيات من شخصين في عمّان.",
    colophon: "الخطوط: Fraunces وIBM Plex. صمّمناه وبنيناه بأنفسنا.",
    visits: "{count} زيارة منذ بدأنا العد.",
    navHeading: "في هذه الصفحة",
    elsewhere: "تجدنا أيضًا",
    founderPages: "المؤسسان",
  },
};

const es: Copy = {
  meta: {
    title: "NextAura AI — webs, asistentes de IA y software de negocio · Amán",
    description:
      "Un estudio de dos fundadores en Amán que construye webs, tiendas online, asistentes de IA en árabe e inglés, CRM y automatización para empresas de Jordania y EAU.",
  },
  nav: {
    skip: "Saltar al contenido",
    home: "NextAura AI, volver arriba",
    work: "Trabajo",
    services: "Servicios",
    studio: "Estudio",
    founders: "Fundadores",
    faq: "Preguntas",
    contact: "Contacto",
    start: "Empezar un proyecto",
    menu: "Menú",
    close: "Cerrar",
  },
  hero: {
    title:
      "Construimos webs, asistentes de IA y software de negocio para empresas de Jordania y EAU.",
    lede: "Webs corporativas, tiendas online, asistentes de chat con IA, CRM y paneles de administración. Somos dos fundadores en Amán: cuando nos escribes, hablas con quien escribe el código.",
    primary: "Empezar un proyecto",
    secondary: "Escríbenos por WhatsApp",
    note: "En árabe o en inglés, como prefieras.",
    caption: "Let's Bake, hecha para Thimar Al-Rabie. Más detalles abajo.",
  },
  work: {
    heading: "Trabajo reciente",
    intro: "{count} sitios, todos en línea. Entra y pruébalos: son reales.",
    caseLabel: "Caso de estudio · E-commerce · Jordania",
    caseTitle: "Let's Bake: un solo sitio para quien hornea en casa y quien compra al por mayor",
    problemLabel: "El problema",
    problem:
      "Thimar Al-Rabie vende ingredientes de repostería a dos clientes muy distintos: gente que hornea en casa, y panaderías, cafeterías y pastelerías que compran al por mayor. [TODO: cómo vendían antes del sitio — WhatsApp, Instagram, distribuidores — y qué no funcionaba.]",
    builtLabel: "Qué construimos",
    built: [
      "Un catálogo en árabe e inglés, en 9 categorías",
      "Recetas y vídeos cortos con los productos en uso",
      "Un formulario de precios mayoristas para panaderías y cafeterías",
      "Pedidos por WhatsApp y una página de «dónde comprar»",
      "Un panel de administración para productos y solicitudes",
    ],
    stackLabel: "Tecnología",
    stack: "Alojado en Vercel. [TODO: confirmar el resto — framework, base de datos, CMS.]",
    outcomeLabel: "Qué cambió",
    outcome:
      "[TODO: resultado real — p. ej. solicitudes mayoristas al mes desde el lanzamiento, tiempo hasta el lanzamiento.]",
    visit: "Abrir Let's Bake",
    desktopAlt:
      "Página de inicio de Let's Bake en escritorio: «Everything for Baking & Pastry», con botones para ver productos y pedir precios mayoristas.",
    mobileAlt: "Página de inicio de Let's Bake en un móvil.",
    moreHeading: "También en línea",
    projects: {
      nextauraFit: {
        kind: "Producto propio · fitness con IA",
        summary:
          "Un entrenador personal con IA que escribe planes de entrenamiento y nutrición y los ajusta según registras tu progreso. Empezó como proyecto de grado en la Universidad de Zarqa y llevó un curso académico. FastAPI, RAG, Supabase, React.",
        alt: "Página de inicio de NextAura FIT.",
      },
      arzanaArabia: {
        kind: "Web corporativa · Arabia Saudí",
        summary:
          "Web bilingüe para una empresa de ingeniería saudí de distribución eléctrica, energía crítica e infraestructura modular.",
        alt: "Página de inicio de Arzana Arabia.",
      },
      alKamal: {
        kind: "Restaurante · Rusaifa, Zarqa",
        summary:
          "Web en árabe primero para un restaurante de desayunos: carta, platos más pedidos, pedidos y cómo llegar.",
        alt: "Página de inicio del restaurante Al Kamal, en árabe.",
      },
      tasweq: {
        kind: "Tienda · Jordania",
        summary:
          "Tienda en árabe de paquetes de crecimiento en Instagram (seguidores, vistas, likes) con precios en dinares jordanos.",
        alt: "Página de inicio de Tasweq, en árabe.",
      },
    },
    opensNewTab: "(se abre en una pestaña nueva)",
  },
  services: {
    heading: "Qué hacemos",
    intro: "Tres tipos de trabajo. La mayoría de proyectos combinan dos.",
    items: [
      {
        title: "Webs y tiendas online",
        body: "Webs corporativas, landing pages, catálogos y tiendas en árabe e inglés. Rápidas en el móvil y fáciles de actualizar para tu equipo.",
        proof: "Let's Bake, Al Kamal, Arzana Arabia",
      },
      {
        title: "Asistentes de IA",
        body: "Asistentes de chat que responden con tus propios documentos, precios y políticas en lugar de adivinar. El de la esquina de esta página es nuestro: pregúntale algo.",
        proof: "RAG, APIs de LLM, árabe e inglés",
      },
      {
        title: "Sistemas de negocio y automatización",
        body: "CRM, paneles, sistemas de reservas y la conexión que mueve datos entre ellos para que nadie vuelva a copiar una hoja de cálculo a mano.",
        proof: "Supabase, FastAPI, APIs externas",
      },
    ],
    pricingHeading: "Cuánto cuesta",
    pricingNote:
      "Son los mismos rangos que usa nuestro estimador de proyectos. ¿Lo necesitas en una semana? La entrega urgente cuesta un poco más.",
    packages: {
      basic: ["Web", "Una landing page o una web corporativa pequeña."],
      business: ["Web + panel", "Productos, ofertas, reservas o galería que editas tú."],
      complete: [
        "Sistema completo",
        "Inicio de sesión, base de datos, integraciones, funciones de IA.",
      ],
    },
    currency: "JOD",
    pricingCta: "Calcula un presupuesto para tu proyecto",
  },
  studio: {
    heading: "Cómo trabajamos",
    body: [
      "NextAura somos Mohannad Abuayyash y Muayid Rabah. Los dos estudiamos inteligencia artificial en la Universidad de Zarqa y dirigimos el estudio desde Amán.",
      "No hay equipo comercial ni traspasos. Nosotros dos definimos el proyecto, lo diseñamos, escribimos el código y respondemos tus mensajes.",
    ],
    processHeading: "Cuatro pasos, sin sorpresas",
    steps: [
      {
        title: "Hablamos",
        body: "Una llamada o un chat de WhatsApp. Preguntamos qué frena tu negocio, no qué funciones quieres.",
      },
      {
        title: "Acordamos el alcance",
        body: "Ponemos por escrito qué construiremos, el precio y la fecha de entrega antes de empezar.",
      },
      {
        title: "Construimos a la vista",
        body: "Recibes un enlace de vista previa y ves el trabajo avanzar, no una gran revelación al final.",
      },
      {
        title: "Lanzamos y seguimos",
        body: "Lo publicamos en tu dominio, arreglamos lo que encuentren los usuarios reales y seguimos ahí para cambios.",
      },
    ],
    stackHeading: "Con qué construimos",
  },
  founders: {
    heading: "Nosotros dos",
    intro: "Durante el proyecto hablarás con los dos.",
    people: {
      mohannad: {
        role: "Fundador y CEO · producto, backend, IA",
        bio: "Dirige los proyectos y escribe casi todo el backend: bases de datos, APIs, integraciones y las funciones de IA que van encima.",
        more: "Más sobre Mohannad",
      },
      moayad: {
        role: "Cofundador · ingeniería de IA",
        bio: "Construye la parte de IA: asistentes RAG, integraciones con LLM, visión por computadora y las APIs de machine learning de NextAura FIT.",
        more: "Más sobre Muayid",
      },
    },
  },
  faq: {
    heading: "Lo que la gente pregunta de verdad",
    items: [
      {
        q: "¿Cuánto cuesta una web?",
        a: "Desde {basic} JOD una web corporativa pequeña, {business} JOD una web con panel de administración y {complete} JOD un sistema completo con inicio de sesión, base de datos e integraciones. El estimador de nuestra página de proyecto te da un rango para tus funciones exactas antes de hablar con nosotros.",
      },
      {
        q: "¿Cuánto tarda?",
        a: "Lo eliges al enviar la solicitud: en una semana (precio urgente), dos semanas, de tres a cuatro semanas o sin prisa. Si el alcance no cabe en la fecha, te lo decimos enseguida.",
      },
      {
        q: "¿Hacéis chatbots de IA que hablen árabe?",
        a: "Sí. Construimos asistentes que responden con tu propio contenido (precios, políticas, catálogos) en árabe e inglés. El asistente de esta página funciona igual.",
      },
      {
        q: "¿Puedo actualizar la web yo mismo?",
        a: "Con el paquete Web + panel o superior, sí: productos, precios, ofertas e imágenes sin tocar código. El paquete básico es para webs que cambian poco.",
      },
      {
        q: "¿Trabajáis con clientes fuera de Jordania?",
        a: "Sí. Arzana Arabia, uno de los sitios de arriba, es una empresa saudí. Llamadas, mensajes y entrega se hacen en remoto, así que la ciudad importa poco.",
      },
      {
        q: "¿Qué pasa después del lanzamiento?",
        a: "Te ayudamos a publicar la web en tu propio dominio y seguimos disponibles para arreglos y cambios. [TODO: confirmar condiciones de soporte — periodo de corrección gratuito, precio de mantenimiento mensual, quién es dueño de las cuentas de hosting.]",
      },
    ],
  },
  reviews: {
    prompt: "¿Has trabajado con nosotros?",
    promptBody: "Cuéntale al próximo cliente cómo fue. Bien o mal, ayuda.",
    open: "Escribir una reseña",
    close: "Ocultar el formulario",
  },
  contact: {
    heading: "Cuéntanos qué intentas resolver.",
    body: "Escríbenos por WhatsApp o rellena el formulario de proyecto. El formulario te da un rango de precio al momento, y respondemos a cada solicitud.",
    primary: "Empezar un proyecto",
    whatsapp: "Escríbenos por WhatsApp",
    emailLabel: "Email",
    whatsappLabel: "WhatsApp",
    location: "Amán, Jordania",
  },
  footer: {
    tagline: "Un estudio de software de dos personas en Amán.",
    colophon: "Compuesto en Fraunces e IBM Plex. Diseñado y construido por nosotros.",
    visits: "{count} visitas desde que empezamos a contar.",
    navHeading: "En esta página",
    elsewhere: "En otros sitios",
    founderPages: "Fundadores",
  },
};

export const siteCopy: Record<Language, Copy> = { en, ar, es };

export function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
