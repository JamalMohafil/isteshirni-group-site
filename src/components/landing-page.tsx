"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Baby,
  BadgeCheck,
  Building2,
  CalendarDays,
  Check,
  ChevronDown,
  ContactRound,
  FileText,
  Globe2,
  GraduationCap,
  Handshake,
  HeartHandshake,
  Landmark,
  Languages,
  Mail,
  MapPin,
  MapPinned,
  Menu,
  MessageCircle,
  PackageCheck,
  Phone,
  Plane,
  Scale,
  UsersRound,
  X,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { type KeyboardEvent, useEffect, useRef, useState } from "react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import type { LandingContent, Locale } from "@/lib/content";

const whatsappUrl = "https://api.whatsapp.com/message/VFS4XCQB44JXI1";
const mapUrl = "https://maps.app.goo.gl/9KJsMvcP2sLcs3dL9";

const iconMap: Record<string, LucideIcon> = {
  scale: Scale,
  languages: Languages,
  id: ContactRound,
  landmark: Landmark,
  users: UsersRound,
  plane: Plane,
  heart: HeartHandshake,
  family: Baby,
  file: FileText,
  building: Building2,
  package: PackageCheck,
  badge: BadgeCheck,
  calendar: CalendarDays,
  graduation: GraduationCap,
  handshake: Handshake,
  map: MapPinned,
};

const rise = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

type Props = { locale: Locale; content: LandingContent };

function BrandLogo({ priority = false }: { priority?: boolean }) {
  return (
    <span className="brand-mark">
      <Image
        src="/images/logo.png"
        width={360}
        height={121}
        alt="ISTeshirni Group"
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        sizes="(max-width: 700px) 142px, 172px"
      />
    </span>
  );
}

function SectionHeading({ eyebrow, title, body, inverse = false }: { eyebrow: string; title: string; body?: string; inverse?: boolean }) {
  return (
    <motion.div
      className={`section-heading ${inverse ? "section-heading-inverse" : ""}`}
      variants={rise}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="kicker">{eyebrow}</span>
      <h2>{title}</h2>
      {body ? <p>{body}</p> : null}
    </motion.div>
  );
}

export function LandingPage({ locale, content }: Props) {
  const isArabic = locale === "ar";
  const alternateLocale = isArabic ? "en" : "ar";
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeGroup, setActiveGroup] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroImageY = useTransform(scrollYProgress, [0, 1], ["0%", reduceMotion ? "0%" : "8%"]);

  const selectedGroup = content.services.groups[activeGroup];
  const selectedServices = selectedGroup.indexes.map((index) => content.services.items[index]);
  const marriageStory = content.focus.items[1];
  const checklist = isArabic
    ? ["جوازات سفر ووثائق هوية سارية", "وثائق الحالة المدنية والصور الشخصية", "ترجمة وتصديق الوثائق عند الحاجة", "تنسيق المواعيد والإجراءات المطلوبة"]
    : ["Valid passports and identification", "Civil-status records and photographs", "Translation and authentication when required", "Coordination of appointments and procedures"];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
  }, [isArabic, locale]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const handleServiceTabKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const lastIndex = content.services.groups.length - 1;
    let nextIndex = index;

    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = lastIndex;
    if (event.key === "ArrowRight") nextIndex = isArabic ? index - 1 : index + 1;
    if (event.key === "ArrowLeft") nextIndex = isArabic ? index + 1 : index - 1;
    if (nextIndex === index && !["Home", "End", "ArrowRight", "ArrowLeft"].includes(event.key)) return;

    event.preventDefault();
    const wrappedIndex = (nextIndex + lastIndex + 1) % (lastIndex + 1);
    setActiveGroup(wrappedIndex);
    requestAnimationFrame(() => document.getElementById(`service-tab-${wrappedIndex}`)?.focus());
  };

  return (
    <main className={`site-shell ${isArabic ? "locale-ar" : "locale-en"}`} dir={isArabic ? "rtl" : "ltr"} lang={locale}>
      <header className="header-v2">
        <div className="page-width header-v2-inner">
          <Link href={`/${locale}`} aria-label={content.brand} onClick={closeMenu}>
            <BrandLogo priority />
          </Link>

          <nav className="desktop-nav-v2" aria-label={isArabic ? "التنقل الرئيسي" : "Primary navigation"}>
            <a href="#services">{content.nav.services}</a>
            <a href="#about">{content.nav.about}</a>
            <a href="#approach">{content.nav.approach}</a>
            <a href="#faq">{content.nav.faq}</a>
          </nav>

          <div className="header-tools">
            <Link className="language-link" href={`/${alternateLocale}`} hrefLang={alternateLocale}>
              <Globe2 size={16} />
              <span>{isArabic ? "EN" : "العربية"}</span>
            </Link>
            <a className="header-contact" href={whatsappUrl} target="_blank" rel="noreferrer">
              {content.actions.consult}
            </a>
            <button
              className="menu-button"
              type="button"
              aria-expanded={menuOpen}
              aria-label={isArabic ? "فتح القائمة" : "Open menu"}
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={21} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div className="mobile-drawer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mobile-drawer-head">
              <BrandLogo />
              <button type="button" onClick={closeMenu} aria-label={isArabic ? "إغلاق القائمة" : "Close menu"}><X size={22} /></button>
            </div>
            <nav aria-label={isArabic ? "قائمة الجوال" : "Mobile navigation"}>
              <a href="#services" onClick={closeMenu}>{content.nav.services}</a>
              <a href="#about" onClick={closeMenu}>{content.nav.about}</a>
              <a href="#approach" onClick={closeMenu}>{content.nav.approach}</a>
              <a href="#faq" onClick={closeMenu}>{content.nav.faq}</a>
              <a href="#contact" onClick={closeMenu}>{content.nav.contact}</a>
            </nav>
            <Link className="drawer-language" href={`/${alternateLocale}`} hrefLang={alternateLocale}>
              <Globe2 size={17} /> {isArabic ? "English" : "العربية"}
            </Link>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <section className="hero-v2" ref={heroRef} aria-labelledby="hero-title">
        <motion.div className="hero-v2-media" style={{ y: heroImageY }} aria-hidden="true">
          <Image src="/images/istanbul-hero.jpg" alt="" fill priority sizes="100vw" />
        </motion.div>
        <div className="hero-v2-overlay" aria-hidden="true" />

        <div className="page-width hero-v2-inner">
          <motion.div
            className="hero-v2-copy"
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.08, delayChildren: 0.12 } } }}
          >
            <motion.span className="hero-kicker" variants={rise}>{content.hero.eyebrow}</motion.span>
            <motion.h1 id="hero-title" variants={rise}>{content.hero.title}</motion.h1>
            <motion.p variants={rise}>{content.hero.body}</motion.p>
            <motion.div className="hero-v2-actions" variants={rise}>
              <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noreferrer">
                <MessageCircle size={18} />{content.actions.consult}
              </a>
              <a className="button-link" href="#services">{content.actions.explore}<ArrowDown size={16} /></a>
            </motion.div>
          </motion.div>

          <div className="hero-proof">
            <span><Check size={15} />{content.hero.proof}</span>
            <span><MapPin size={15} />{content.hero.location}</span>
          </div>
        </div>
      </section>

      <section className="services-v2 section-space" id="services">
        <div className="page-width">
          <div className="intro-split">
            <SectionHeading eyebrow={content.services.eyebrow} title={content.services.title} />
            <p>{content.services.body}</p>
          </div>

          <div className="service-browser">
            <div className="service-tabs" role="tablist" aria-label={content.services.title}>
              {content.services.groups.map((group, index) => (
                <button
                  key={group.title}
                  id={`service-tab-${index}`}
                  type="button"
                  role="tab"
                  aria-selected={activeGroup === index}
                  aria-controls="service-panel"
                  tabIndex={activeGroup === index ? 0 : -1}
                  className={activeGroup === index ? "active" : ""}
                  onClick={() => setActiveGroup(index)}
                  onKeyDown={(event) => handleServiceTabKey(event, index)}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {group.title}
                </button>
              ))}
            </div>

            <div className="service-panel" id="service-panel" role="tabpanel" aria-labelledby={`service-tab-${activeGroup}`}>
              <div className="service-panel-summary">
                <span className="kicker">{content.services.eyebrow}</span>
                <AnimatePresence mode="wait">
                  <motion.div key={selectedGroup.title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22 }}>
                    <h3>{selectedGroup.title}</h3>
                    <p>{selectedGroup.body}</p>
                  </motion.div>
                </AnimatePresence>
                <a href={whatsappUrl} target="_blank" rel="noreferrer">{content.actions.consult}<ArrowUpRight size={16} /></a>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  className="service-panel-list"
                  key={activeGroup}
                  initial={{ opacity: 0, x: isArabic ? -12 : 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: isArabic ? 12 : -12 }}
                  transition={{ duration: 0.25 }}
                >
                  {selectedServices.map((service) => {
                    const Icon = iconMap[service.icon] ?? FileText;
                    return (
                      <article key={service.title}>
                        <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                        <div><h4>{service.title}</h4><p>{service.description}</p></div>
                      </article>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <section className="about-v2" id="about">
        <div className="about-v2-media">
          <Image src="/images/consultation.webp" alt="" fill sizes="(max-width: 860px) 100vw, 48vw" />
        </div>
        <div className="about-v2-copy">
          <SectionHeading eyebrow={content.about.eyebrow} title={content.about.title} body={content.about.body} />
          <div className="about-stat">
            <strong>{content.about.statValue}</strong>
            <span>{content.about.statLabel}</span>
          </div>
          <ul>
            {content.about.principles.map((item) => <li key={item}><Check size={16} />{item}</li>)}
          </ul>
          <blockquote>“{content.about.quote}”</blockquote>
        </div>
      </section>

      <section className="process-v2 section-space" id="approach">
        <div className="page-width">
          <SectionHeading eyebrow={content.process.eyebrow} title={content.process.title} body={content.process.body} />
          <div className="process-v2-list">
            {content.process.steps.map((step, index) => (
              <motion.article key={step.number} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.45, delay: index * 0.06 }}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="feature-v2 section-space">
        <div className="page-width feature-v2-grid">
          <div className="feature-v2-media">
            <Image src={marriageStory.image} alt="" fill sizes="(max-width: 860px) 100vw, 43vw" />
          </div>
          <div className="feature-v2-copy">
            <span className="kicker">{marriageStory.label}</span>
            <h2>{marriageStory.title}</h2>
            <p>{marriageStory.body}</p>
            <ul>
              {checklist.map((item) => <li key={item}><Check size={16} />{item}</li>)}
            </ul>
            <a className="button button-dark" href={whatsappUrl} target="_blank" rel="noreferrer">{content.actions.consult}<ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="faq-v2 section-space" id="faq">
        <div className="page-width faq-v2-grid">
          <div className="faq-v2-heading">
            <SectionHeading eyebrow={content.faq.eyebrow} title={content.faq.title} body={content.faq.body} />
            <a className="button-link dark-link" href={whatsappUrl} target="_blank" rel="noreferrer">{content.actions.whatsapp}<MessageCircle size={16} /></a>
          </div>
          <div className="faq-v2-list">
            {content.faq.items.map((item, index) => (
              <details key={item.question}>
                <summary><span>{String(index + 1).padStart(2, "0")}</span><strong>{item.question}</strong><ChevronDown size={18} /></summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-v2" id="contact">
        <div className="page-width contact-v2-inner">
          <div>
            <span className="kicker">{content.contact.eyebrow}</span>
            <h2>{content.contact.title}</h2>
            <p>{content.contact.body}</p>
            <a className="button button-teal" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={18} />{content.actions.whatsapp}</a>
          </div>
          <address>
            <a href="tel:+905356611556"><Phone size={18} /><span><small>{content.contact.phoneLabel}</small><bdi>+90 535 661 15 56</bdi></span></a>
            <a href="mailto:info@isteshirnigroup.com"><Mail size={18} /><span><small>{content.contact.emailLabel}</small><bdi>info@isteshirnigroup.com</bdi></span></a>
            <a href={mapUrl} target="_blank" rel="noreferrer"><MapPin size={18} /><span><small>{content.contact.addressLabel}</small>{content.contact.address}</span></a>
          </address>
        </div>
      </section>

      <footer className="footer-v2">
        <div className="page-width footer-v2-top">
          <div><BrandLogo /><p>{content.footer.tagline}</p></div>
          <nav aria-label={isArabic ? "روابط التذييل" : "Footer links"}>
            <a href="#services">{content.nav.services}</a><a href="#about">{content.nav.about}</a><a href="#faq">{content.nav.faq}</a><a href="#contact">{content.nav.contact}</a>
          </nav>
          <div className="social-links">
            <a href="https://www.instagram.com/ISTESHIRNI_GROUP" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram size={17} /></a>
            <a href="https://www.facebook.com/people/Isteshirni_Group/100091921009443/" target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebookF size={15} /></a>
          </div>
        </div>
        <div className="page-width footer-v2-bottom"><p>{content.footer.rights}</p><a href="https://www.pexels.com/photo/istanbul-skyline-at-sunset-over-bosphorus-33831644/" target="_blank" rel="noreferrer">{content.footer.photo}</a></div>
      </footer>

      <a className="whatsapp-fab" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label={content.actions.whatsapp}><MessageCircle size={22} /></a>
    </main>
  );
}
