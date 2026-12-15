export type Language = "ar" | "en"

export interface TranslationDictionary {
  meta: {
    title: string
    description: string
    skipToContent: string
  }
  nav: {
    brandName: string
    brandBadge: string
    features: string
    howItWorks: string
    testimonials: string
    pricing: string
    faq: string
    login: string
    cta: string
    themeToggleDark: string
    themeToggleLight: string
    langSwitchLabel: string
    currentLangName: string
    switchLangTarget: string
    mobileThemeDark: string
    mobileThemeLight: string
    mobileThemeEnableLight: string
    mobileThemeEnableDark: string
    mobileCta: string
  }
  hero: {
    releaseBadge: string
    releaseSub: string
    titlePart1: string
    titleHighlight: string
    titlePart2: string
    subtitle: string
    startTrial: string
    watchDemo: string
    trustNoCard: string
    trustTrial: string
    trustSetup: string
    mockup: {
      liveTitle: string
      realtime: string
      tabGrowth: string
      tabTasks: string
      timeframe: string
      tooltip: string
      sales: string
      target: string
      amount: string
      thisWeek: string
      acceleration: string
      automatedTasks: string
      completedTasks: string
    }
  }
  partners: {
    heading: string
    brands: Array<{ name: string; tag: string }>
  }
  clients: {
    badge: string
    title: string
    subtitle: string
    brands: Array<{ id: string; name: string; category: string }>
  }
  features: {
    badge: string
    title: string
    subtitle: string
    tabs: {
      all: string
      automation: string
      insights: string
      security: string
    }
    explore: string
    items: Array<{
      id: string
      category: "automation" | "insights" | "security"
      title: string
      badge: string
      description: string
      metric: string
    }>
  }
  storyShowcase: {
    badge: string
    title: string
    subtitle: string
    visualCard: {
      workflowTitle: string
      activeNow: string
      instantProcessing: string
      ratePerHour: string
      conversionRate: string
      conversionValue: string
      comparedToLastMonth: string
      integrationsTitle: string
      integrationsCount: string
      banner: string
    }
    tabs: {
      flow: { label: string; title: string; desc: string }
      insights: { label: string; title: string; desc: string }
      apps: { label: string; title: string; desc: string }
    }
    bullets: [string, string]
  }
  testimonials: {
    badge: string
    title: string
    subtitle: string
    stats: [
      { value: string; label: string },
      { value: string; label: string },
      { value: string; label: string },
    ]
    items: Array<{
      id: number
      quote: string
      author: string
      role: string
      company: string
      stats: string
      avatarInitials: string
      rating: number
    }>
  }
  pricing: {
    badge: string
    title: string
    subtitle: string
    monthly: string
    annual: string
    saveBadge: string
    currency: string
    perMonth: string
    billedAnnually: string
    includedHeader: string
    refundNote: string
    popularBadge: string
    plans: Array<{
      id: string
      name: string
      badge: string
      monthlyPrice: number
      annualPrice: number
      description: string
      popular: boolean
      ctaText: string
      features: string[]
    }>
  }
  faq: {
    badge: string
    title: string
    subtitle: string
    items: Array<{ q: string; a: string }>
  }
  finalCta: {
    badge: string
    title: string
    subtitle: string
    emailPlaceholder: string
    buttonText: string
    processing: string
    successTitle: string
    successDesc: (email: string) => string
    errorValidEmail: string
    cancelAnytime: string
    support247: string
    noCardTrial: string
  }
  footer: {
    tagline: string
    productCol: string
    solutionsCol: string
    legalCol: string
    copyright: (year: number) => string
    backToTop: string
    productLinks: Array<{ label: string; href: string }>
    solutionLinks: Array<{ label: string; href: string }>
    legalLinks: Array<{ label: string; href: string }>
  }
  demoModal: {
    title: string
    subtitle: string
    stepOf: (current: number, total: number) => string
    pause: string
    resume: string
    restart: string
    cta: string
    steps: Array<{
      title: string
      duration: string
      description: string
      detail: string
      metric: string
    }>
  }
  trialModal: {
    title: string
    subtitle: string
    nameLabel: string
    namePlaceholder: string
    emailLabel: string
    emailPlaceholder: string
    companyLabel: string
    companyPlaceholder: string
    planLabel: string
    planOptions: string[]
    securityBadge: string
    submitButton: string
    submitting: string
    errorRequired: string
    errorEmail: string
  }
  toasts: {
    welcome: (name: string, company: string, plan: string, email: string) => { title: string; description: string }
    ctaSuccess: (email: string) => { title: string; description: string }
    featureExplore: (title: string) => { title: string; description: string }
  }
}

export const translations: Record<Language, TranslationDictionary> = {
  ar: {
    meta: {
      title: "لوحة — صفحة هبوط بلوحة قيادة زجاجية عائمة",
      description: "لوحة — الحل الذكي لتنمية أعمالك بوتيرة أسرع وبأقل جهد. لوحة واحدة تجمع مهامك وتقاريرك لفرق عمل أكثر إنتاجية.",
      skipToContent: "انتقل إلى المحتوى",
    },
    nav: {
      brandName: "لوحة",
      brandBadge: "لـ",
      features: "الميزات",
      howItWorks: "كيف يعمل",
      testimonials: "آراء العملاء",
      pricing: "الأسعار",
      faq: "الأسئلة الشائعة",
      login: "تسجيل الدخول",
      cta: "ابدأ الآن مجاناً",
      themeToggleDark: "التبديل إلى الوضع النهاري",
      themeToggleLight: "التبديل إلى الوضع الليلي",
      langSwitchLabel: "Switch to English",
      currentLangName: "العربية",
      switchLangTarget: "English",
      mobileThemeDark: "الوضع الليلي مفعّل",
      mobileThemeLight: "الوضع النهاري مفعّل",
      mobileThemeEnableLight: "تفعيل النهاري",
      mobileThemeEnableDark: "تفعيل الليلي",
      mobileCta: "ابدأ تجربتك المجانية (14 يوماً)",
    },
    hero: {
      releaseBadge: "الإصدار 3.0 متاح الآن",
      releaseSub: "أتمتة ذكية أسرع 3 مرات",
      titlePart1: "الحل الذكي لتنمية أعمالك",
      titleHighlight: "بوتيرة أسرع",
      titlePart2: "وبأقل جهد",
      subtitle: "لوحة قيادة سحابية متكاملة تجمع مهام فريقك، تقاريرك المالية، ومؤشرات الأداء اللحظية في شاشة واحدة فائقة الهدوء والسرعة.",
      startTrial: "ابدأ تجربتك المجانية",
      watchDemo: "شاهد كيف يعمل (2 دقيقة)",
      trustNoCard: "لا حاجة لبطاقة ائتمان",
      trustTrial: "تجربة مجانية لمدة 14 يوماً",
      trustSetup: "إعداد فوري في دقيقتين",
      mockup: {
        liveTitle: "لوحة القيادة المباشرة",
        realtime: "تحديث لحظي",
        tabGrowth: "نمو الأداء",
        tabTasks: "المهام النشطة",
        timeframe: "آخر 30 يوماً",
        tooltip: "+38.4% نمو قياسي",
        sales: "المبيعات المحققة",
        target: "الهدف الشهري",
        amount: "+8,420 ر.س",
        thisWeek: "هذا الأسبوع",
        acceleration: "تسارع ملحوظ في تدفق العمليات",
        automatedTasks: "مهام مؤتمتة",
        completedTasks: "مهمة مكتملة",
      },
    },
    partners: {
      heading: "شريك موثوق لأكثر من 2,500 علامة تجارية ومنشأة طموحة في المملكة والخليج",
      brands: [
        { name: "أرام للتقنية", tag: "تقنية مالية" },
        { name: "سحابة نماء", tag: "حلول سحابية" },
        { name: "سداد برو", tag: "مدفوعات رقمية" },
        { name: "مدار للخدمات اللوجستية", tag: "سلاسل إمداد" },
        { name: "أفق للاستثمار", tag: "استشارات أعمال" },
        { name: "رتل الرقمية", tag: "تجارة إلكترونية" },
      ],
    },
    clients: {
      badge: "عملاؤنا",
      title: "كيف يقود التزامنا برضا العملاء إلى تحقيق النجاح",
      subtitle: "نفخر بالعلاقات طويلة الأمد التي بنيناها مع العديد من عملائنا، ونتطلع إلى مواصلة خدمتهم واكتساب ثقتهم لسنوات عديدة قادمة.",
      brands: [
        { id: "loom", name: "Loom", category: "تسجيل الفيديو السحابي" },
        { id: "imgur", name: "imgur", category: "مشاركة الوسائط" },
        { id: "apple-watch", name: "Apple Watch", category: "الأجهزة الذكية والصحة" },
        { id: "yahoo", name: "yahoo!", category: "خدمات الويب والإعلام" },
        { id: "tumblr", name: "tumblr", category: "منصات التدوين الرقمي" },
        { id: "brave", name: "Brave", category: "التصفح والخصوصية" },
      ],
    },
    features: {
      badge: "قدرات بلا حدود",
      title: "أقل جهداً، نتائج أوضح وأسرع",
      subtitle: "صممنا كل أداة داخل \"لوحة\" بعناية لتزيل العقبات اليومية وتمنح فريقك مساحة أكبر للإبداع وتحقيق الأهداف.",
      tabs: {
        all: "جميع الميزات",
        automation: "الأتمتة وسير العمل",
        insights: "التقارير والتحليلات",
        security: "الأمان والدعم",
      },
      explore: "استكشف",
      items: [
        {
          id: "automation",
          category: "automation",
          title: "أتمتة ذكية",
          badge: "وفر 15 ساعة أسبوعياً",
          description: "وفر ساعات عمل طويلة عبر أتمتة المهام الروتينية وسير العمل المتكرر دون كتابة سطر برمجي واحد.",
          metric: "99.8% دقة التنفيذ",
        },
        {
          id: "analytics",
          category: "insights",
          title: "تقارير لحظية",
          badge: "تحديث فوري",
          description: "بيانات دقيقة ومؤشرات أداء تُحدث لحظة بلحظة لتمكين قادة الأعمال من اتخاذ قرارات مبنية على حقائق موثوقة.",
          metric: "تأخير أقل من ثانية",
        },
        {
          id: "integration",
          category: "automation",
          title: "تكامل سلس",
          badge: "+50 تطبيقاً",
          description: "اربط منصتك بسهولة مع أدواتك اليومية مثل سلة، زد، سلاك، جوجل، وواتساب للأعمال بخطوات معدودة.",
          metric: "ربط فوري في 3 دقائق",
        },
        {
          id: "security",
          category: "security",
          title: "حماية وأمان عالي",
          badge: "معايير مصرفية",
          description: "تشفير متقدم لكافة بياناتك وفق بروتوكولات AES-256 الدولية مع نسخ احتياطي سحابي تلقائي كل ساعة.",
          metric: "تشفير كامل من طرف إلى طرف",
        },
        {
          id: "collaboration",
          category: "automation",
          title: "إدارة فرق مرنة",
          badge: "صلاحيات متعددة",
          description: "حدد أدواراً وصلاحيات دقيقة لكل عضو في فريقك مع تتبع مباشر للإنتاجية والمسؤوليات المنجزة.",
          metric: "سجل تدقيق كامل للأنشطة",
        },
        {
          id: "support",
          category: "insights",
          title: "دعم فني استثنائي",
          badge: "24/7 على مدار الساعة",
          description: "فريق استشاري متخصص متاح لمساعدتك في أي وقت، مع جلسات تدريب مخصصة لتمكين فريقك من استثمار المنصة.",
          metric: "استجابة خلال 5 دقائق",
        },
      ],
    },
    storyShowcase: {
      badge: "الرؤية والتميز",
      title: "كل ما يحرك عملك، في مساحة واحدة هادئة.",
      subtitle: "لا مزيد من التشتت بين عشرات النوافذ والأدوات المعزولة. تجمع \"لوحة\" شتات مشاريعك وتمنحك سيطرة تامة ورؤية موحدة تعزز اتخاذ القرار السليم في الوقت المناسب.",
      visualCard: {
        workflowTitle: "سير عمل الطلبات",
        activeNow: "نشط الآن",
        instantProcessing: "معالجة فورية للبيانات",
        ratePerHour: "3,420 معاملة / ساعة",
        conversionRate: "معدل التحويل",
        conversionValue: "+42.6%",
        comparedToLastMonth: "مقارنة بالشهر السابق",
        integrationsTitle: "التكاملات الموثوقة",
        integrationsCount: "50+ أداة",
        banner: "واجهة تفاعلية مصممة لراحة التفكير والقرار",
      },
      tabs: {
        flow: {
          label: "أتمتة العمليات",
          title: "بناء مسارات العمل بمرونة وسهولة",
          desc: "حدد المشغلات والشروط التلقائية لإسناد المهام، إرسال الإشعارات، وتحديث قواعد البيانات دون أي تدخل بشري.",
        },
        insights: {
          label: "لوحات المؤشرات",
          title: "تقارير فورية تدعم اتخاذ القرارات الجريئة",
          desc: "مؤشرات حية تقيس العائد على الاستثمار، إنتاجية الموظفين، ورضا العملاء بمخططات تفاعلية واضحة.",
        },
        apps: {
          label: "الربط التقني",
          title: "توافق سريع مع منظومتك الرقمية الحالية",
          desc: "تكامل آمن وسريع عبر واجهات برمجة التطبيقات (API) وWebhooks مع دعم المنصات السعودية والعالمية.",
        },
      },
      bullets: [
        "تصميم يراعي سهولة القراءة وتخفيف الإجهاد البصري أثناء ساعات العمل الطويلة.",
        "جاهزية فورية للعمل مع فرق العمل المتوزعة في مختلف المدن والمناطق.",
      ],
    },
    testimonials: {
      badge: "قصص نجاح حقيقية",
      title: "ماذا يقول قادة الأعمال عن تجربتهم مع لوحة؟",
      subtitle: "نتائج مثبتة وأرقام ملموسة تعكس التغيير الحقيقي الذي تصنعه المنصة في أعمال شركائنا يومياً.",
      stats: [
        { value: "+40%", label: "متوسط نمو معدل التحويل والمبيعات" },
        { value: "15+ ساعة", label: "توفير أسبوعي لكل مدير وفريق عمل" },
        { value: "99.4%", label: "نسبة رضا وتقييمات العملاء الإيجابية" },
      ],
      items: [
        {
          id: 1,
          quote: "زاد معدل تحويل متجرنا بنسبة 42% خلال أول 30 يوماً فقط من تشغيل أتمتة 'لوحة'. المنصة وفرت علينا تكاليف توظيف فريق إضافي لمتابعة السلات المتروكة وخدمة العملاء.",
          author: "م. عبدالله الشمري",
          role: "الرئيس التنفيذي ومؤسس",
          company: "متاجر نمو للتجارة الإلكترونية",
          stats: "+42% معدل التحويل",
          avatarInitials: "ع.ش",
          rating: 5,
        },
        {
          id: 2,
          quote: "أفضل استثمار تقني قمنا به هذا العام. واجهة عربية ساحرة بالغة النقاء والوضوح، والتقارير اللحظية ساعدت شركاءنا على اتخاذ قرارات تسويقية حاسمة ضاعفت مبيعاتنا الشهرية.",
          author: "سارة المهيدب",
          role: "مديرة العمليات والنمو",
          company: "مجموعة أفق للاستشارات وحلول الأعمال",
          stats: "توفير 18 ساعة أسبوعياً",
          avatarInitials: "س.م",
          rating: 5,
        },
        {
          id: 3,
          quote: "الربط مع أدواتنا وتطبيقات المحاسبة تم في أقل من 15 دقيقة. الدعم الفني استثنائي وسريع الاستجابة بشكل يفوق التوقعات. أصبحت 'لوحة' هي العقل المركزي لإدارة كل مشاريعنا.",
          author: "د. فيصل القحطاني",
          role: "المؤسس التقني",
          company: "تك ستارت لحلول البرمجيات",
          stats: "99.9% استقرار تقني",
          avatarInitials: "ف.ق",
          rating: 5,
        },
      ],
    },
    pricing: {
      badge: "شفافية كاملة بدون مفاجآت",
      title: "خطط تسعير مرنة تواكب نمو أعمالك",
      subtitle: "ابدأ بتجربة مجانية لمدة 14 يوماً بدون أي التزام مالي، ورقِّ خطتك عندما تتوسع أعمالك.",
      monthly: "الدفع الشهري",
      annual: "الدفع السنوي",
      saveBadge: "وفر 20%",
      currency: "ر.س",
      perMonth: "/ شهرياً",
      billedAnnually: "(تُدفع سنوياً)",
      includedHeader: "ما يشمله هذا الاشتراك:",
      refundNote: "ضمان استرداد الأموال خلال 14 يوماً دون شروط",
      popularBadge: "الأكثر شعبية واختياراً",
      plans: [
        {
          id: "starter",
          name: "الأساسية",
          badge: "للمشاريع الناشئة والرواد",
          monthlyPrice: 149,
          annualPrice: 119,
          description: "الميزات الأساسية لأتمتة المهام اليومية وإدارة الأعمال الفردية بكفاءة عالية.",
          popular: false,
          ctaText: "ابدأ التجربة المجانية",
          features: [
            "حتى 3 مستخدمين",
            "أتمتة 500 مهمة شهرياً",
            "تحديث البيانات كل 15 دقيقة",
            "ربط 3 تطبيقات أساسية",
            "دعم فني عبر البريد الإلكتروني",
          ],
        },
        {
          id: "pro",
          name: "الاحترافية",
          badge: "الخيار الأكثر طلباً وشعبية",
          monthlyPrice: 349,
          annualPrice: 279,
          description: "الحل الأمثل للشركات المتنامية التي تحتاج لتحليلات لحظية وأتمتة موسعة لسير العمل.",
          popular: true,
          ctaText: "ابدأ تجربتك المجانية (14 يوماً)",
          features: [
            "حتى 15 مستخدماً مع صلاحيات متقدمة",
            "أتمتة غير محدودة للمهام",
            "تقارير وتحليلات لحظية فورية (Real-time)",
            "ربط غير محدود مع أكثر من 50 تطبيقاً",
            "أمان مصرفي متقدم وسجل تدقيق للأنشطة",
            "دعم فني مخصص ذو أولوية 24/7",
          ],
        },
        {
          id: "enterprise",
          name: "المؤسسات",
          badge: "للمنظومات والشركات الكبرى",
          monthlyPrice: 799,
          annualPrice: 639,
          description: "بنية تحتية مخصصة، مستويات أمان قصوى، ودعم هندسي مباشر يلبي متطلبات المؤسسات.",
          popular: false,
          ctaText: "تواصل مع المبيعات",
          features: [
            "عدد غير محدود من المستخدمين والفرق",
            "خوادم مخصصة وعزل تام للبيانات",
            "واجهات برمجة خاصة (Custom APIs)",
            "مدير حساب تقني مخصص",
            "اتفاقية مستوى الخدمة (SLA 99.99%)",
            "تدريب حضوري أو افتراضي لكامل المنشأة",
          ],
        },
      ],
    },
    faq: {
      badge: "إجابات سريعة وواضحة",
      title: "الأسئلة الشائعة",
      subtitle: "كل ما تحتاج لمعرفته قبل بدء استخدام منصة \"لوحة\".",
      items: [
        {
          q: "هل أحتاج إلى إدخال بطاقة ائتمانية لبدء التجربة المجانية؟",
          a: "كلا، إطلاقاً. يمكنك بدء تجربتك المجانية لمدة 14 يوماً بإدخال اسمك وبريدك الإلكتروني فقط والوصول الفوري لكافة ميزات المنصة دون أي التزام أو دفع مسبق.",
        },
        {
          q: "كم يستغرق ربط المنصة مع أدواتي الحالية وتجهيز الحساب؟",
          a: "تستغرق عملية التهيئة الأولية دقيقتين فقط. كما يتوفر معالج ربط تلقائي يرشدك خطوة بخطوة للربط مع متجرك الإلكتروني (سلة، زد) أو تطبيقاتك اليومية بنقرات بسيطة.",
        },
        {
          q: "هل يمكنني إلغاء اشتراكي أو تغيير الخطة في أي وقت؟",
          a: "نعم بالتأكيد. يمكنك ترقية خطتك، تخفيضها، أو إلغاء الاشتراك في أي لحظة مباشرة من لوحة التحكم بنقرة واحدة وبدون أي رسوم خفية.",
        },
        {
          q: "كيف تضمنون أمان وسرية بيانات منشأتي ومعاملاتها؟",
          a: "نعتمد أعلى معايير الحماية المصرفية؛ حيث تُشفر جميع البيانات أثناء النقل والتخزين بتقنية AES-256، وتُستضاف في مراكز بيانات فائقة الأمان مع نسخ احتياطي دوري كل ساعة وتوافق تام مع الأنظمة السعودية لحماية البيانات.",
        },
        {
          q: "هل تقدمون تدريباً ودعماً فنياً مخصصاً لفريقي؟",
          a: "نعم، كافة المشتركين يحصلون على دعم فني مباشر على مدار الساعة، كما توفر خطط 'الاحترافية' و'المؤسسات' جلسات إعداد وتدريب مخصصة لفريق العمل لضمان تحقيق أعلى عائد إنتاجي بأسرع وقت.",
        },
      ],
    },
    finalCta: {
      badge: "ابدأ نقلتك النوعية اليوم",
      title: "جاهز لنقل أعمالك إلى المستوى التالي؟",
      subtitle: "انضم إلى أكثر من 2,500 منشأة وشركة تتوسع بثقة وذكاء عبر لوحة تحكم واحدة تجمع كل عملياتك.",
      emailPlaceholder: "أدخل بريدك الإلكتروني للعمل...",
      buttonText: "احصل على وصول فوري",
      processing: "جاري المعالجة...",
      successTitle: "رائع! تم تسجيل اهتمامك بنجاح",
      successDesc: (email: string) => `أرسلنا رابط الوصول الفوري إلى ${email}`,
      errorValidEmail: "يرجى إدخال عنوان بريد إلكتروني صحيح.",
      cancelAnytime: "إلغاء فوري في أي وقت",
      support247: "دعم فني استشاري 24/7",
      noCardTrial: "بدون بطاقة ائتمان • تجربة 14 يوماً",
    },
    footer: {
      tagline: "الحل الذكي لتنمية أعمالك بوتيرة أسرع وبأقل جهد. لوحة تحكم واحدة تجمع مهامك وتقاريرك وتكاملاتك لتتحرك فرقك بوضوح وثقة تامة.",
      productCol: "المنتج",
      solutionsCol: "الحلول والقطاعات",
      legalCol: "المعلومات القانونية",
      copyright: (year: number) => `جميع الحقوق محفوظة © ${year} منصة لوحة. صُمم بإتقان لدعم رواد الأعمال والمنشآت الطموحة.`,
      backToTop: "العودة للأعلى",
      productLinks: [
        { label: "الأتمتة الذكية", href: "#features" },
        { label: "التقارير اللحظية", href: "#features" },
        { label: "التكاملات والربط", href: "#showcase" },
        { label: "لوحات التحكم", href: "#showcase" },
        { label: "خطط الأسعار", href: "#pricing" },
      ],
      solutionLinks: [
        { label: "للتجارة الإلكترونية", href: "#features" },
        { label: "للشركات الناشئة", href: "#features" },
        { label: "للمؤسسات والمنظومات", href: "#pricing" },
        { label: "لإدارة العمليات والفرق", href: "#features" },
      ],
      legalLinks: [
        { label: "سياسة الخصوصية", href: "#faq" },
        { label: "الشروط والأحكام", href: "#faq" },
        { label: "أمن وسرية البيانات", href: "#features" },
        { label: "اتفاقية مستوى الخدمة", href: "#pricing" },
      ],
    },
    demoModal: {
      title: "جولة تفاعلية: كيف تعمل لوحة خلال دقيقتين؟",
      subtitle: "استكشف سلاسة العمل وسرعة التهيئة",
      stepOf: (current: number, total: number) => `الخطوة ${current} من ${total}`,
      pause: "إيقاف مؤقت",
      resume: "متابعة العرض",
      restart: "إعادة من البداية",
      cta: "ابدأ التجربة المجانية الآن",
      steps: [
        {
          title: "1. الربط التلقائي بأدواتك الحالية",
          duration: "30 ثانية",
          description: "اختر متجرك أو تطبيقاتك السحابية (سلة، زد، سلاك، جوجل) ويتم الربط المشفر فوراً.",
          detail: "مزامنة تلقائية للطلبات، المنتجات، والعملاء دون الحاجة لتدخل فني.",
          metric: "50+ تطبيق مدعوم بنقرة واحدة",
        },
        {
          title: "2. تفعيل مسارات الأتمتة الذكية",
          duration: "45 ثانية",
          description: "حدد القواعد المنطقية: عند اكتمال طلب أو تسجيل عميل جديد، تُنفذ المهام المترابطة آلياً.",
          detail: "إرسال إشعارات واتساب، تحديث جداول المهام، وإصدار الفواتير اللحظية.",
          metric: "توفير 15 ساعة عمل أسبوعياً",
        },
        {
          title: "3. الاستمتاع بالتقارير المباشرة والنمو",
          duration: "45 ثانية",
          description: "راقب نمو مبيعاتك، أداء فريقك، وسرعة الاستجابة في لوحة بيانية عائمة لحظية ونقية.",
          detail: "تنبيهات فورية عند حدوث أي انحراف في مؤشرات الأداء المستهدفة.",
          metric: "نمو معدل التحويل بأكثر من 40%",
        },
      ],
    },
    trialModal: {
      title: "ابدأ تجربتك المجانية لمدة 14 يوماً",
      subtitle: "بدون بطاقة ائتمان • إعداد فوري في دقيقتين",
      nameLabel: "الاسم الكريم *",
      namePlaceholder: "مثال: عبدالله الشمري",
      emailLabel: "البريد الإلكتروني للعمل *",
      emailPlaceholder: "name@company.com",
      companyLabel: "اسم الشركة أو المتجر *",
      companyPlaceholder: "مثال: شركة مدار الرقمية",
      planLabel: "الخطة المختارة للتجربة",
      planOptions: ["الأساسية", "الاحترافية", "المؤسسات"],
      securityBadge: "بياناتك محمية ومشفرة بأعلى معايير الخصوصية المعتمدة.",
      submitButton: "تأكيد وبدء الوصول الفوري",
      submitting: "جاري إعداد حسابك...",
      errorRequired: "يرجى تعبئة كافة الحقول المطلوبة للمتابعة.",
      errorEmail: "يرجى إدخال عنوان بريد إلكتروني صحيح.",
    },
    toasts: {
      welcome: (name, company, plan, email) => ({
        title: "مرحباً بك في لوحة!",
        description: `تم إعداد حساب تجريبي لـ ${name} (${company}) على خطة ${plan}. تم إرسال بيانات الدخول إلى ${email}.`,
      }),
      ctaSuccess: (email) => ({
        title: "تم إرسال رابط الوصول المباشر!",
        description: `أهلاً بك، أرسلنا لك رابط تهيئة حسابك في 'لوحة' إلى ${email}.`,
      }),
      featureExplore: (title) => ({
        title: `استكشاف ميزة ${title}`,
        description: "يمكنك تجربة هذه الميزة مجاناً فور تفعيل حسابك التجريبي.",
      }),
    },
  },
  en: {
    meta: {
      title: "Luha — Modern High-Converting Floating Glass Landing Page",
      description: "Luha — The smart command center to grow your business faster with less effort. Unify tasks, reporting, and team workflows.",
      skipToContent: "Skip to main content",
    },
    nav: {
      brandName: "Luha",
      brandBadge: "L",
      features: "Features",
      howItWorks: "How It Works",
      testimonials: "Testimonials",
      pricing: "Pricing",
      faq: "FAQ",
      login: "Sign In",
      cta: "Get Started Free",
      themeToggleDark: "Switch to Light Mode",
      themeToggleLight: "Switch to Dark Mode",
      langSwitchLabel: "التبديل إلى العربية",
      currentLangName: "English",
      switchLangTarget: "العربية",
      mobileThemeDark: "Dark mode active",
      mobileThemeLight: "Light mode active",
      mobileThemeEnableLight: "Enable Light",
      mobileThemeEnableDark: "Enable Dark",
      mobileCta: "Start 14-Day Free Trial",
    },
    hero: {
      releaseBadge: "Release 3.0 Live Now",
      releaseSub: "3x faster intelligent automation",
      titlePart1: "The Smart Solution to Scale",
      titleHighlight: "Faster & Smarter",
      titlePart2: "with zero friction",
      subtitle: "An all-in-one cloud command center unifying your team tasks, financial insights, and real-time operational KPIs on a serene, ultra-responsive canvas.",
      startTrial: "Start Your Free Trial",
      watchDemo: "See How It Works (2 min)",
      trustNoCard: "No credit card required",
      trustTrial: "14-day free trial",
      trustSetup: "2-minute instant setup",
      mockup: {
        liveTitle: "Live Operations Hub",
        realtime: "Real-time sync",
        tabGrowth: "Growth Trends",
        tabTasks: "Active Tasks",
        timeframe: "Last 30 Days",
        tooltip: "+38.4% Record Surge",
        sales: "Net Revenue",
        target: "Monthly Target",
        amount: "+$8,420",
        thisWeek: "This Week",
        acceleration: "Remarkable surge in operational throughput",
        automatedTasks: "Automated Jobs",
        completedTasks: "completed tasks",
      },
    },
    partners: {
      heading: "Trusted by over 2,500 ambitious brands and forward-thinking enterprises",
      brands: [
        { name: "Aram Tech", tag: "Fintech" },
        { name: "Namaa Cloud", tag: "Cloud Solutions" },
        { name: "Sadad Pro", tag: "Digital Payments" },
        { name: "Madar Logistics", tag: "Supply Chain" },
        { name: "Ofok Ventures", tag: "Consulting" },
        { name: "Ratel Digital", tag: "E-Commerce" },
      ],
    },
    clients: {
      badge: "OUR CLIENTS",
      title: "How Our Commitment to Satisfaction Drives Success",
      subtitle: "We are proud of the long-term relationships we have built with many of our clients, and we look forward to continuing to serve them and earn their trust for many years to come.",
      brands: [
        { id: "loom", name: "Loom", category: "Video Messaging" },
        { id: "imgur", name: "imgur", category: "Media Sharing" },
        { id: "apple-watch", name: "Apple Watch", category: "Smart Wearables" },
        { id: "yahoo", name: "yahoo!", category: "Web Services & Media" },
        { id: "tumblr", name: "tumblr", category: "Microblogging" },
        { id: "brave", name: "Brave", category: "Private Browsing" },
      ],
    },
    features: {
      badge: "Boundless Capabilities",
      title: "Less effort, clearer outcomes, faster wins",
      subtitle: "Every tool in Luha has been meticulously engineered to strip away routine operational bottlenecks and grant your team room to innovate.",
      tabs: {
        all: "All Features",
        automation: "Automation & Workflows",
        insights: "Analytics & Insights",
        security: "Security & Support",
      },
      explore: "Explore",
      items: [
        {
          id: "automation",
          category: "automation",
          title: "Intelligent Automation",
          badge: "Save 15 hrs / week",
          description: "Eliminate repetitive tasks and orchestrate cross-team workflows without writing a single line of code.",
          metric: "99.8% Execution Accuracy",
        },
        {
          id: "analytics",
          category: "insights",
          title: "Real-time Analytics",
          badge: "Instant Updates",
          description: "Live telemetry and mission-critical metrics updated instantly to empower decisions grounded in objective truth.",
          metric: "Sub-second latency",
        },
        {
          id: "integration",
          category: "automation",
          title: "Frictionless Integration",
          badge: "50+ Connectors",
          description: "Seamlessly plug into your everyday toolkit—Slack, Google Workspace, WhatsApp Business, and custom APIs.",
          metric: "Live in 3 minutes",
        },
        {
          id: "security",
          category: "security",
          title: "Enterprise-grade Shield",
          badge: "Banking Standard",
          description: "AES-256 end-to-end encryption with hourly automated cloud backups and strict role-based access control.",
          metric: "E2E Zero-knowledge encryption",
        },
        {
          id: "collaboration",
          category: "automation",
          title: "Agile Team Governance",
          badge: "Granular Roles",
          description: "Define bespoke access tiers for every member, complete with real-time velocity tracking and clear ownership.",
          metric: "Comprehensive audit logging",
        },
        {
          id: "support",
          category: "insights",
          title: "White-glove Support",
          badge: "24/7 Dedicated",
          description: "Direct access to technical strategists around the clock, paired with custom onboarding sessions for your staff.",
          metric: "< 5 minute response time",
        },
      ],
    },
    storyShowcase: {
      badge: "Vision & Mastery",
      title: "Everything driving your business, in one serene space.",
      subtitle: "No more bouncing between disconnected apps and fragmented tabs. Luha unifies every operational signal into a singular, harmonious vantage point.",
      visualCard: {
        workflowTitle: "Order Processing Flow",
        activeNow: "Active Now",
        instantProcessing: "Live Ingestion Engine",
        ratePerHour: "3,420 ops / hour",
        conversionRate: "Conversion Lift",
        conversionValue: "+42.6%",
        comparedToLastMonth: "vs. previous month",
        integrationsTitle: "Connected Apps",
        integrationsCount: "50+ Tools",
        banner: "An interface designed for clarity of thought and swift execution",
      },
      tabs: {
        flow: {
          label: "Workflow Engine",
          title: "Design dynamic operational pipelines with ease",
          desc: "Define triggers and nested conditional logic to route tasks, send notifications, and sync databases automatically.",
        },
        insights: {
          label: "Executive Dashboards",
          title: "Live metrics that illuminate bold decisions",
          desc: "Real-time charts illustrating ROI, team throughput, and customer sentiment with uncompromising precision.",
        },
        apps: {
          label: "Ecosystem Sync",
          title: "Instant harmony with your existing tech stack",
          desc: "Robust REST & Webhook connectors built to bridge regional and global commerce engines effortlessly.",
        },
      },
      bullets: [
        "Human-centric ergonomics engineered to minimize visual fatigue across prolonged working sessions.",
        "Built from the ground up for distributed, cross-border teams operating across multiple time zones.",
      ],
    },
    testimonials: {
      badge: "Proven Customer Impact",
      title: "What visionary leaders say about Luha",
      subtitle: "Validated returns and tangible milestones our partners experience in their day-to-day operations.",
      stats: [
        { value: "+40%", label: "Average conversion and sales uplift" },
        { value: "15+ hrs", label: "Weekly time saved per manager & team" },
        { value: "99.4%", label: "Customer satisfaction and rating score" },
      ],
      items: [
        {
          id: 1,
          quote: "Our store conversion surged 42% within our first 30 days of running Luha's automations. It saved us from having to hire extra staff just to manage abandoned carts and routine follow-ups.",
          author: "Eng. Abdullah Al-Shammari",
          role: "Founder & CEO",
          company: "Numow E-Commerce Stores",
          stats: "+42% Conversion Rate",
          avatarInitials: "AS",
          rating: 5,
        },
        {
          id: 2,
          quote: "The single best technology investment we made this year. Crystal-clear interface and instant reporting that allowed our leadership to make marketing shifts that doubled monthly revenue.",
          author: "Sarah Al-Muhaidib",
          role: "Head of Operations & Growth",
          company: "Ofok Business Advisory Group",
          stats: "18 hrs / week saved",
          avatarInitials: "SM",
          rating: 5,
        },
        {
          id: 3,
          quote: "Plugging in our ERP and finance tools took under 15 minutes. Support is world-class, responsive, and genuinely proactive. Luha has become the operational command center of our firm.",
          author: "Dr. Faisal Al-Qahtani",
          role: "Co-Founder & CTO",
          company: "TechStart Software Solutions",
          stats: "99.9% Tech Reliability",
          avatarInitials: "FQ",
          rating: 5,
        },
      ],
    },
    pricing: {
      badge: "Complete Transparency, Zero Surprises",
      title: "Predictable pricing scaled to your ambition",
      subtitle: "Begin with a risk-free 14-day trial without commitments, then elevate your plan as your team accelerates.",
      monthly: "Monthly Billing",
      annual: "Annual Billing",
      saveBadge: "Save 20%",
      currency: "SAR",
      perMonth: "/ month",
      billedAnnually: "(billed annually)",
      includedHeader: "Included in this subscription:",
      refundNote: "14-day unconditional money-back guarantee",
      popularBadge: "Most Popular Choice",
      plans: [
        {
          id: "starter",
          name: "Starter",
          badge: "For emerging founders & solopreneurs",
          monthlyPrice: 149,
          annualPrice: 119,
          description: "Core automation essentials to coordinate daily tasks and run single-operator setups cleanly.",
          popular: false,
          ctaText: "Start Free Trial",
          features: [
            "Up to 3 active team seats",
            "500 automated actions / month",
            "15-minute sync intervals",
            "3 core application integrations",
            "Standard email support",
          ],
        },
        {
          id: "pro",
          name: "Professional",
          badge: "Most selected by growing teams",
          monthlyPrice: 349,
          annualPrice: 279,
          description: "The complete engine for scaling organizations requiring real-time telemetries and deep workflow rules.",
          popular: true,
          ctaText: "Start 14-Day Free Trial",
          features: [
            "Up to 15 team seats with advanced permissions",
            "Unlimited automated workflow jobs",
            "Real-time instant live analytics",
            "Unlimited connections to 50+ applications",
            "Advanced banking encryption & audit logs",
            "24/7 prioritized dedicated support",
          ],
        },
        {
          id: "enterprise",
          name: "Enterprise",
          badge: "For large organizations & conglomerates",
          monthlyPrice: 799,
          annualPrice: 639,
          description: "Dedicated infrastructure, uncompromising security parameters, and hands-on solution architecture.",
          popular: false,
          ctaText: "Contact Sales",
          features: [
            "Unlimited team members & business units",
            "Isolated cloud tenancy & dedicated VPC",
            "Custom API endpoints & webhook pipelines",
            "Dedicated Technical Account Manager",
            "99.99% Enterprise SLA guarantee",
            "Onsite or virtual corporate enablement",
          ],
        },
      ],
    },
    faq: {
      badge: "Quick & Transparent Answers",
      title: "Frequently Asked Questions",
      subtitle: "Everything you need to know before initiating your journey with Luha.",
      items: [
        {
          q: "Do I need a credit card to activate the free trial?",
          a: "No, absolutely not. You can start your 14-day full-access trial simply by providing your name and work email. No payment details or upfront commitments required.",
        },
        {
          q: "How long does it take to connect our existing tools?",
          a: "Initial onboarding takes about two minutes. Our built-in guided connector walks you through pairing your e-commerce stores (Salla, Zid, Shopify) and daily apps in a few clicks.",
        },
        {
          q: "Can I cancel or alter my subscription tier at any point?",
          a: "Yes, at any time. You can upgrade, downgrade, or cancel your subscription directly from your settings panel with one click and zero hidden penalties.",
        },
        {
          q: "How do you guarantee the security and privacy of our corporate data?",
          a: "We adhere to strict banking-grade protocols: all data in transit and at rest is secured via AES-256 encryption, hosted in SOC-2 compliant facilities with hourly encrypted snapshots.",
        },
        {
          q: "Do you offer hands-on onboarding and training for our staff?",
          a: "Yes! All subscribers enjoy 24/7 technical assistance. Professional and Enterprise tiers include dedicated walkthrough workshops to ensure immediate productivity gains.",
        },
      ],
    },
    finalCta: {
      badge: "Ignite Your Transformation",
      title: "Ready to take your business to the next tier?",
      subtitle: "Join over 2,500 progressive companies orchestrating growth with confidence and poise across one central hub.",
      emailPlaceholder: "Enter your work email address...",
      buttonText: "Get Instant Access",
      processing: "Securing your spot...",
      successTitle: "Awesome! You are officially onboard",
      successDesc: (email: string) => `We've dispatched your access credentials directly to ${email}`,
      errorValidEmail: "Please enter a valid work email address.",
      cancelAnytime: "Instant cancellation anytime",
      support247: "24/7 Strategist assistance",
      noCardTrial: "No card needed • 14-day full trial",
    },
    footer: {
      tagline: "The smart command center to grow your business faster with less effort. Unify tasks, reporting, and team workflows in one calm, reliable space.",
      productCol: "Product",
      solutionsCol: "Solutions",
      legalCol: "Legal & Trust",
      copyright: (year: number) => `All rights reserved © ${year} Luha Platform. Crafted with precision for ambitious operators.`,
      backToTop: "Back to top",
      productLinks: [
        { label: "Intelligent Automation", href: "#features" },
        { label: "Live Telemetry", href: "#features" },
        { label: "Integrations & APIs", href: "#showcase" },
        { label: "Interactive Hub", href: "#showcase" },
        { label: "Subscription Tiers", href: "#pricing" },
      ],
      solutionLinks: [
        { label: "E-Commerce Brands", href: "#features" },
        { label: "High-Growth Startups", href: "#features" },
        { label: "Corporate Enterprises", href: "#pricing" },
        { label: "Distributed Operations", href: "#features" },
      ],
      legalLinks: [
        { label: "Privacy Policy", href: "#faq" },
        { label: "Terms of Service", href: "#faq" },
        { label: "Security & Encryption", href: "#features" },
        { label: "Service Level Agreement", href: "#pricing" },
      ],
    },
    demoModal: {
      title: "Interactive Tour: How Luha works in 2 minutes",
      subtitle: "Explore seamless onboarding and intuitive operations",
      stepOf: (current: number, total: number) => `Step ${current} of ${total}`,
      pause: "Pause Demo",
      resume: "Play Demo",
      restart: "Restart",
      cta: "Start Free Trial Now",
      steps: [
        {
          title: "1. Auto-connect existing toolchains",
          duration: "30 sec",
          description: "Select your e-commerce platform or cloud applications and initiate secure end-to-end sync.",
          detail: "Automated ingestion of orders, inventories, and customer profiles with zero manual intervention.",
          metric: "50+ one-click pre-built connectors",
        },
        {
          title: "2. Activate intelligent automation pipelines",
          duration: "45 sec",
          description: "Establish intuitive logic gates: when an order settles or a lead registers, cascade workflows automatically.",
          detail: "Instant transactional alerts, task allocation, and automated invoice dispatches.",
          metric: "Reclaim 15 hours per week",
        },
        {
          title: "3. Command live telemetry and scale",
          duration: "45 sec",
          description: "Observe revenue trajectories, velocity, and resolution times on a serene, real-time floating dashboard.",
          detail: "Automated alerts whenever operational KPIs deviate from target ranges.",
          metric: "+40% Average conversion uplift",
        },
      ],
    },
    trialModal: {
      title: "Start your 14-day full free trial",
      subtitle: "No credit card required • Instant setup in 2 minutes",
      nameLabel: "Full Name *",
      namePlaceholder: "e.g. Alex Morgan",
      emailLabel: "Work Email *",
      emailPlaceholder: "name@company.com",
      companyLabel: "Company or Brand Name *",
      companyPlaceholder: "e.g. Acme Digital Ltd",
      planLabel: "Selected Trial Plan",
      planOptions: ["Starter", "Professional", "Enterprise"],
      securityBadge: "Your corporate data is encrypted under bank-grade compliance standards.",
      submitButton: "Confirm & Start Instant Access",
      submitting: "Preparing your workspace...",
      errorRequired: "Please complete all required fields to continue.",
      errorEmail: "Please enter a valid work email address.",
    },
    toasts: {
      welcome: (name, company, plan, email) => ({
        title: "Welcome to Luha!",
        description: `Trial workspace initiated for ${name} (${company}) on the ${plan} tier. Credentials sent to ${email}.`,
      }),
      ctaSuccess: (email) => ({
        title: "Access link dispatched!",
        description: `Welcome aboard! We've sent your Luha workspace onboarding link to ${email}.`,
      }),
      featureExplore: (title) => ({
        title: `Exploring ${title}`,
        description: "You can explore this capability free right after creating your trial account.",
      }),
    },
  },
}
