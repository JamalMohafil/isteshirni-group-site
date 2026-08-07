export const locales = ["ar", "en"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export type Service = {
  title: string;
  description: string;
  icon: string;
};

export type FAQ = { question: string; answer: string };

export type LandingContent = {
  meta: { title: string; description: string };
  brand: string;
  nav: { services: string; approach: string; about: string; faq: string; contact: string };
  actions: { consult: string; explore: string; whatsapp: string; directions: string };
  hero: { eyebrow: string; title: string; body: string; proof: string; location: string; scroll: string };
  services: {
    eyebrow: string;
    title: string;
    body: string;
    groups: { title: string; body: string; indexes: number[] }[];
    items: Service[];
  };
  process: {
    eyebrow: string;
    title: string;
    body: string;
    steps: { number: string; title: string; body: string }[];
  };
  about: {
    eyebrow: string;
    title: string;
    body: string;
    quote: string;
    statValue: string;
    statLabel: string;
    principles: string[];
  };
  focus: {
    eyebrow: string;
    title: string;
    items: { label: string; title: string; body: string; image: string }[];
  };
  faq: { eyebrow: string; title: string; body: string; items: FAQ[] };
  contact: {
    eyebrow: string;
    title: string;
    body: string;
    phoneLabel: string;
    emailLabel: string;
    addressLabel: string;
    address: string;
    office: string;
  };
  footer: { tagline: string; rights: string; photo: string };
};

const ar: LandingContent = {
  meta: {
    title: "معاملاتك في تركيا بخطوات أوضح",
    description: "استشارات قانونية، إقامة وجنسية، تثبيت زواج، ترجمة محلفة، معاملات قنصلية وخدمات إدارية في تركيا.",
  },
  brand: "استشيرني غروب",
  nav: { services: "خدماتنا", approach: "كيف نعمل", about: "من نحن", faq: "الأسئلة", contact: "تواصل معنا" },
  actions: { consult: "ابدأ استشارتك", explore: "استكشف الخدمات", whatsapp: "تواصل عبر واتساب", directions: "الاتجاهات إلى المكتب" },
  hero: {
    eyebrow: "خبرة قانونية وإدارية في قلب إسطنبول",
    title: "معاملاتك في تركيا، بخطوات أوضح.",
    body: "من أول سؤال حتى اكتمال المعاملة، نرتّب لك الطريق ونرافقك في الإجراءات القانونية والإدارية بلغتك.",
    proof: "خدمة عملاء من أكثر من 70 دولة",
    location: "الفاتح، إسطنبول",
    scroll: "مرّر للاكتشاف",
  },
  services: {
    eyebrow: "خدمات متكاملة",
    title: "اختر ما تريد إنجازه.",
    body: "بدل البحث بين عشرات الصفحات، ابدأ من نوع معاملتك وسنوضح لك الخدمات المرتبطة بها.",
    groups: [
      { title: "الإقامة والشؤون القانونية", body: "للإقامة والجنسية والزواج والتأشيرات وكل ما يحتاج مسارًا قانونيًا واضحًا.", indexes: [0, 2, 3, 4, 5, 6] },
      { title: "الوثائق والمعاملات السورية", body: "استخراج وترجمة وتصديق الوثائق ومتابعة المعاملات القنصلية والمواعيد.", indexes: [1, 7, 8, 9, 12] },
      { title: "النقل والشهادات", body: "شحن آمن للوثائق والبضائع ومساندة في متطلبات شهادات القيادة المهنية.", indexes: [10, 11] },
      { title: "الدراسة والأعمال والسياحة", body: "قبولات جامعية ووساطة تجارية وخدمات تساعدك على الدراسة والعمل وزيارة تركيا.", indexes: [13, 14, 15] },
    ],
    items: [
      { title: "استشارات قانونية", description: "حلول مخصصة للعقود والمعاملات والتمثيل ضمن القانون التركي.", icon: "scale" },
      { title: "ترجمة محلفة ونوتر", description: "ترجمة دقيقة وتصديق رسمي للوثائق بما يتوافق مع الإجراءات التركية.", icon: "languages" },
      { title: "إذن إقامة", description: "متابعة خطوات طلب الإقامة وتجهيز الملف من البداية حتى التقديم.", icon: "id" },
      { title: "الجنسية التركية وطلب الاسترحام", description: "مساندة في فهم المسار القانوني وتجهيز الطلب والوثائق المطلوبة.", icon: "landmark" },
      { title: "دعوة لمّ شمل إلى تركيا", description: "تنظيم متطلبات الدعوة والطلب للمساعدة في جمع العائلة من جديد.", icon: "users" },
      { title: "تأشيرة VIP إلى تركيا", description: "مساعدة شخصية وسريعة في إجراءات السفر والتأشيرة.", icon: "plane" },
      { title: "تثبيت زواج تركي", description: "تنسيق الوثائق والمواعيد والإجراءات اللازمة لتسجيل الزواج في تركيا.", icon: "heart" },
      { title: "تثبيت زواج وأولاد في سوريا", description: "متابعة الإجراءات الرسمية بعناية وإعداد الملف المناسب.", icon: "family" },
      { title: "استخراج أوراق رسمية من سوريا", description: "تسهيل الحصول على الوثائق الرسمية والتحقق من متطلبات التصديق.", icon: "file" },
      { title: "خدمات القنصلية السورية", description: "مساندة في المعاملات القنصلية وتجديد الوثائق وتصديقاتها.", icon: "building" },
      { title: "شحن أوراق وبضائع", description: "شحن آمن وفي الوقت المناسب من تركيا إلى وجهات حول العالم.", icon: "package" },
      { title: "شهادة SRC وPSİKOTEKNİK", description: "مساعدة في استكمال متطلبات الشهادات وفق اللوائح التركية.", icon: "badge" },
      { title: "حجز جميع أنواع المواعيد", description: "تنظيم حجوزات المواعيد للخدمات والمعاملات المختلفة.", icon: "calendar" },
      { title: "قبولات جامعية", description: "اختيار الجامعة والبرنامج ومتابعة وثائق التقديم والمواعيد.", icon: "graduation" },
      { title: "وساطة تجارية", description: "دعم عملي لتقريب وجهات النظر وحل النزاعات التجارية بكفاءة.", icon: "handshake" },
      { title: "خدمات سياحية", description: "تخطيط الرحلات والحجوزات والبرامج المخصصة داخل تركيا.", icon: "map" },
    ],
  },
  process: {
    eyebrow: "طريقة عمل واضحة",
    title: "من الاستشارة إلى الإنجاز، نرتّب التفاصيل.",
    body: "لا يوجد ملفان متطابقان. نبدأ بفهم حالتك قبل اقتراح أي خطوة.",
    steps: [
      { number: "01", title: "نفهم حالتك", body: "تخبرنا بهدفك والوثائق المتوفرة لديك، ونحدّد المسار الأنسب." },
      { number: "02", title: "نرتّب الملف", body: "نجهّز قائمة المتطلبات وننسّق الترجمة والتصديق والمواعيد اللازمة." },
      { number: "03", title: "نرافق الإجراء", body: "نتابع معك الخطوات ونبقيك على اطلاع حتى اكتمال المعاملة." },
    ],
  },
  about: {
    eyebrow: "من نحن",
    title: "خبرة محلية تفهم الصورة كاملة.",
    body: "استشيرني غروب شركة متخصصة في المعاملات القانونية والإدارية في تركيا. نعرف أن التعامل مع نظام جديد وبلغة مختلفة قد يكون مرهقًا، لذلك نحوّل الإجراء إلى خطوات مفهومة ومترابطة.",
    quote: "شريكك الموثوق في تركيا لجميع المعاملات القانونية والإدارية.",
    statValue: "+70",
    statLabel: "دولة وصل منها عملاؤنا",
    principles: ["حلول تناسب كل حالة", "متابعة بلغتك", "وضوح في المتطلبات", "شبكة خبرة داخل تركيا"],
  },
  focus: {
    eyebrow: "الأكثر طلبًا",
    title: "ملفات حساسة تحتاج ترتيبًا دقيقًا.",
    items: [
      { label: "الإقامة والجنسية", title: "ملف كامل يبدأ من وضعك أنت.", body: "نوع الطلب يغيّر الوثائق والمدة. نراجع حالتك ونبني قائمة متطلبات واضحة قبل التقديم.", image: "/images/residency.webp" },
      { label: "تسجيل الزواج", title: "من الوثائق إلى الموعد والتحاليل.", body: "نساعد الأزواج الأجانب في تجهيز جوازات السفر، الصور، وثائق الحالة المدنية وما يلزم من تصديقات.", image: "/images/notary.webp" },
      { label: "المعاملات والشحن", title: "وثائقك تصل إلى حيث يجب.", body: "استخراج وتصديق وشحن الوثائق والبضائع من تركيا إلى وجهات حول العالم بطريقة منظمة.", image: "/images/shipping.webp" },
    ],
  },
  faq: {
    eyebrow: "إجابات مباشرة",
    title: "قبل أن تبدأ، هذه أهم الأسئلة.",
    body: "المتطلبات والمدة تختلف بحسب الجنسية ونوع الملف؛ الاستشارة تحدد ما ينطبق على حالتك.",
    items: [
      { question: "ما هي طرق التأهل للإقامة التركية؟", answer: "توجد مسارات مختلفة بحسب الحالة، مثل العمل أو الزواج من مواطن تركي أو بعض أشكال الاستثمار. نراجع وضعك ونساعدك في تحديد المسار الأنسب." },
      { question: "كم تستغرق معاملة الجنسية عادةً؟", answer: "تختلف المدة بحسب نوع الطلب وتعقيد الحالة والجهة المختصة. بعد مراجعة ملفك يمكننا إعطاؤك تقديرًا أقرب للواقع." },
      { question: "ما الوثائق المطلوبة للإقامة أو الجنسية؟", answer: "تختلف الوثائق حسب نوع الطلب. نزوّدك بقائمة مخصصة ونساعدك في جمع الوثائق وترجمتها وتجهيزها بالشكل الصحيح." },
      { question: "كيف أبدأ معاملة لمّ الشمل؟", answer: "نبدأ بمراجعة صلة القرابة ووضع المقيم في تركيا، ثم نرتب الوثائق ونوضح خطوات تقديم طلب التأشيرة والمتابعة." },
      { question: "ما الوثائق الأساسية لتثبيت الزواج للأجانب؟", answer: "عادة تشمل جوازات سفر سارية، صورًا شخصية، وثائق الحالة المدنية وإثبات الدخول أو الإقامة. قد تختلف التفاصيل حسب الجنسية والحالة الزوجية السابقة." },
      { question: "هل يمكن تسجيل زواج تم خارج تركيا؟", answer: "نعم، وقد يتطلب ذلك تصديق شهادة الزواج الأجنبية أو وضع أبوستيل وترجمة محلفة. نحدد الخطوات بعد مراجعة الوثيقة وبلد إصدارها." },
      { question: "كيف أبدأ التقديم إلى جامعة في تركيا؟", answer: "نحدد الجامعات والبرامج المناسبة، ثم نراجع شروط القبول والاختبارات والمواعيد ونرتب ملف التقديم." },
      { question: "هل تساعدون في تخطيط رحلة كاملة إلى تركيا؟", answer: "نعم، تشمل الخدمات السياحية المساعدة في الإقامة والتنقل والجولات، مع إمكانية تخصيص البرنامج حسب اهتماماتك وميزانيتك." },
    ],
  },
  contact: {
    eyebrow: "لنبدأ",
    title: "أخبرنا ما الذي تريد إنجازه.",
    body: "أرسل تفاصيل حالتك، وسيعود إليك الفريق لتحديد الخطوة الأولى والمتطلبات الأساسية.",
    phoneLabel: "واتساب وهاتف",
    emailLabel: "البريد الإلكتروني",
    addressLabel: "العنوان",
    address: "İskenderpaşa Mahallesi, Yeşil Tekke Kuyulu Sokak, Turan Han, No: 21, 34080 Fatih/İstanbul",
    office: "المكتب في الفاتح، إسطنبول",
  },
  footer: { tagline: "وضوح أكثر في كل معاملة.", rights: "© 2026 استشيرني غروب. جميع الحقوق محفوظة.", photo: "صورة إسطنبول: Eyüpcan Timur / Pexels" },
};

const en: LandingContent = {
  meta: {
    title: "Clearer Steps for Life in Turkey",
    description: "Legal consultancy, residency, citizenship, marriage registration, sworn translation, consular and administrative services in Turkey.",
  },
  brand: "ISTeshirni Group",
  nav: { services: "Services", approach: "Our approach", about: "About", faq: "FAQ", contact: "Contact" },
  actions: { consult: "Start a consultation", explore: "Explore services", whatsapp: "Chat on WhatsApp", directions: "Get directions" },
  hero: {
    eyebrow: "Legal and administrative expertise in Istanbul",
    title: "Clearer steps for your life in Turkey.",
    body: "From the first question to the final document, we organise the process and guide you through Turkey’s legal and administrative procedures.",
    proof: "Serving clients from 70+ countries",
    location: "Fatih, Istanbul",
    scroll: "Scroll to discover",
  },
  services: {
    eyebrow: "End-to-end support",
    title: "Choose what you need to accomplish.",
    body: "Start with the type of process you have, and we’ll show you the services connected to it.",
    groups: [
      { title: "Residency & legal matters", body: "For residency, citizenship, marriage, visas and procedures that need a clear legal path.", indexes: [0, 2, 3, 4, 5, 6] },
      { title: "Documents & Syrian affairs", body: "Document procurement, translation, authentication, consular services and appointments.", indexes: [1, 7, 8, 9, 12] },
      { title: "Shipping & certificates", body: "Secure shipping and support with professional driving certificate requirements.", indexes: [10, 11] },
      { title: "Education, business & travel", body: "University admissions, commercial mediation and support for studying, working and travelling.", indexes: [13, 14, 15] },
    ],
    items: [
      { title: "Legal consultancy", description: "Tailored guidance on contracts, transactions and representation under Turkish law.", icon: "scale" },
      { title: "Sworn translation & notary", description: "Accurate translation and official authentication for legal documents.", icon: "languages" },
      { title: "Residency permits", description: "Support with the application path, documentation and submission process.", icon: "id" },
      { title: "Citizenship & pardon applications", description: "Guidance through the relevant legal procedure and document preparation.", icon: "landmark" },
      { title: "Family reunification invitations", description: "Organising the invitation and visa requirements to reunite loved ones.", icon: "users" },
      { title: "VIP visa to Turkey", description: "Responsive, personalised assistance for travel and visa procedures.", icon: "plane" },
      { title: "Turkish marriage registration", description: "Coordinating documents, appointments and formal registration steps.", icon: "heart" },
      { title: "Marriage & child registration in Syria", description: "Careful support with the relevant official procedures and files.", icon: "family" },
      { title: "Official documents from Syria", description: "Facilitating document procurement and authentication requirements.", icon: "file" },
      { title: "Syrian consular services", description: "Support for consular processes, renewals and document attestations.", icon: "building" },
      { title: "Document & cargo shipping", description: "Secure, timely shipping from Turkey to destinations worldwide.", icon: "package" },
      { title: "SRC & psychotechnical certificates", description: "Assistance with certificate requirements under Turkish regulations.", icon: "badge" },
      { title: "Appointment booking", description: "Coordinating appointments across administrative and support services.", icon: "calendar" },
      { title: "University admissions", description: "University selection, application requirements and deadline guidance.", icon: "graduation" },
      { title: "Commercial mediation", description: "Practical support to resolve commercial disputes efficiently and amicably.", icon: "handshake" },
      { title: "Tourism services", description: "Trip planning, reservations and tailored experiences across Turkey.", icon: "map" },
    ],
  },
  process: {
    eyebrow: "A clear approach",
    title: "From consultation to completion, we organise the details.",
    body: "No two files are identical. We understand your circumstances before suggesting the next step.",
    steps: [
      { number: "01", title: "Understand your case", body: "Tell us your goal and what documents you have; we identify the suitable route." },
      { number: "02", title: "Prepare the file", body: "We create the checklist and coordinate translations, authentication and appointments." },
      { number: "03", title: "Guide the process", body: "We follow the steps with you and keep you informed through completion." },
    ],
  },
  about: {
    eyebrow: "About ISTeshirni",
    title: "Local expertise that sees the whole picture.",
    body: "ISTeshirni Group specialises in legal and administrative matters in Turkey. We know that a new system and unfamiliar language can feel overwhelming, so we turn the process into clear, connected steps.",
    quote: "Your trusted partner in Turkey for legal and administrative matters.",
    statValue: "70+",
    statLabel: "countries represented by our clients",
    principles: ["Solutions for your case", "Guidance in your language", "Clear requirements", "An experienced local network"],
  },
  focus: {
    eyebrow: "Most requested",
    title: "Sensitive files need careful organisation.",
    items: [
      { label: "Residency & citizenship", title: "A complete file built around your situation.", body: "Application type changes the documents and timing. We review your case and build a clear checklist before submission.", image: "/images/residency.webp" },
      { label: "Marriage registration", title: "From documents to appointments and analyses.", body: "We help foreign couples organise passports, photos, civil-status records and any required authentication.", image: "/images/notary.webp" },
      { label: "Documents & shipping", title: "Your documents, where they need to be.", body: "Procurement, authentication and secure shipping of documents and cargo from Turkey to destinations worldwide.", image: "/images/shipping.webp" },
    ],
  },
  faq: {
    eyebrow: "Direct answers",
    title: "What to know before you begin.",
    body: "Requirements and timelines vary by nationality and case type; a consultation confirms what applies to you.",
    items: [
      { question: "What are the different ways to qualify for Turkish residency?", answer: "Routes vary by circumstance and can include work, marriage to a Turkish citizen or certain investments. We review your situation and help identify the suitable option." },
      { question: "How long does a citizenship application take?", answer: "Timing varies with the application type, complexity and responsible authority. After reviewing your file, we can provide a more realistic estimate." },
      { question: "What documents do I need for residency or citizenship?", answer: "Documents depend on the application type. We provide a tailored checklist and help gather, translate and prepare each item correctly." },
      { question: "How do I begin a family reunification application?", answer: "We first review the family relationship and the sponsor’s status in Turkey, then organise the documents and explain the visa submission process." },
      { question: "What are the basic documents for foreign marriage registration?", answer: "They commonly include valid passports, photographs, civil-status records and proof of legal entry or residence. Details can change by nationality and previous marital status." },
      { question: "Can a marriage completed abroad be registered in Turkey?", answer: "Yes. The foreign certificate may need legalisation or an Apostille and sworn translation. We confirm the steps after reviewing the document and issuing country." },
      { question: "How do I start applying to a Turkish university?", answer: "We identify suitable universities and programmes, then review admission requirements, exams and deadlines and organise the application file." },
      { question: "Can you help plan a complete trip to Turkey?", answer: "Yes. Tourism support can include accommodation, transportation and tours, with an itinerary tailored to your interests and budget." },
    ],
  },
  contact: {
    eyebrow: "Let’s begin",
    title: "Tell us what you need to accomplish.",
    body: "Share the details of your situation and our team will help identify the first step and core requirements.",
    phoneLabel: "WhatsApp & phone",
    emailLabel: "Email",
    addressLabel: "Address",
    address: "İskenderpaşa Mahallesi, Yeşil Tekke Kuyulu Sokak, Turan Han, No: 21, 34080 Fatih/İstanbul",
    office: "Our office in Fatih, Istanbul",
  },
  footer: { tagline: "More clarity in every process.", rights: "© 2026 ISTeshirni Group. All rights reserved.", photo: "Istanbul photograph: Eyüpcan Timur / Pexels" },
};

export function getContent(locale: Locale): LandingContent {
  return locale === "ar" ? ar : en;
}
