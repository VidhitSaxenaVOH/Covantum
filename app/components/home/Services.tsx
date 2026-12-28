import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  Microscope,
  Users,
  MonitorSmartphone,
} from "lucide-react";
import Reveal from "./Reveal";
import styles from "./home.module.css";

const practices = [
  {
    num: "01",
    title: "Healthcare Advisory",
    tagline: "Strategic clarity for complex healthcare markets.",
    desc: "We help healthcare organizations understand their markets, define their positioning, and communicate their value with greater clarity.",
    listLabel: "Our advisory capabilities include",
    items: [
      "Healthcare brand positioning and strategy",
      "Market and buyer research",
      "Value proposition development",
      "Stakeholder engagement planning",
      "Go-to-market and launch strategy",
    ],
    cta: "Explore Healthcare Advisory",
    icon: <BrainCircuit size={28} />,
    gold: true,
  },
  {
    num: "02",
    title: "Scientific Communications",
    tagline: "Complex science. Clearly communicated.",
    desc: "We translate scientific evidence and clinical knowledge into accurate, accessible, and audience-relevant communication.",
    listLabel: "Our scientific communication capabilities include",
    items: [
      "Medical and scientific writing",
      "Manuscript and publication support",
      "Scientific narrative development",
      "Literature and evidence reviews",
      "Survey design and analysis",
      "Scientific and educational content",
    ],
    cta: "Explore Scientific Communications",
    icon: <Microscope size={28} />,
    gold: false,
  },
  {
    num: "03",
    title: "HCP Engagement",
    tagline: "Meaningful engagement with healthcare professionals.",
    desc: "We help organizations develop relevant engagement initiatives that connect scientific information with the needs and interests of healthcare professionals.",
    listLabel: "Our HCP engagement capabilities include",
    items: [
      "HCP engagement strategy",
      "Clinician education programs",
      "Scientific webinars and podcasts",
      "Educational content development",
      "Scientific community building",
      "Engagement planning and reporting",
    ],
    cta: "Explore HCP Engagement",
    icon: <Users size={28} />,
    gold: false,
  },
  {
    num: "04",
    title: "Digital Strategy & Communications",
    tagline: "Digital experiences built around healthcare understanding.",
    desc: "We combine healthcare knowledge with digital communication capabilities to strengthen brand visibility, communicate value, and support audience engagement.",
    listLabel: "Our capabilities include",
    items: [
      "Healthcare website strategy and development",
      "Search engine optimization",
      "Healthcare content marketing",
      "Digital campaigns",
      "Executive thought leadership",
      "Multimedia communication",
      "Digital performance measurement",
    ],
    cta: "Explore Digital Strategy",
    icon: <MonitorSmartphone size={28} />,
    gold: true,
  },
];

export default function Services() {
  return (
    <section id="what-we-do" className={`${styles.section} ${styles.bgSurface}`}>
      {/* Old anchor kept so existing "/#practice-areas" links still land here */}
      <span id="practice-areas" aria-hidden="true" />
      <div className="container">
        <Reveal className={styles.header}>
          <h2 className={styles.sectionHeading}>What We Do</h2>
          <span className={styles.eyebrow}>Our Expertise</span>
          <h3 className={styles.title}>
            Integrated Healthcare Expertise.{" "}
            <span className="text-teal">One Strategic Partner.</span>
          </h3>
          <p className={styles.lead}>
            Healthcare challenges rarely exist in isolation. Scientific
            communication, market positioning, professional engagement, and
            digital visibility all contribute to how an organization is
            understood and perceived.
          </p>
          <p className={styles.lead}>
            Covantum brings these capabilities together through four
            complementary practices.
          </p>
        </Reveal>

        <div className={styles.grid2}>
          {practices.map((p, i) => (
            <Reveal key={p.num} delay={(i % 2) * 0.1} className={styles.card}>
              <div className={styles.cardTop}>
                <div
                  className={`${styles.iconWrapper} ${p.gold ? styles.iconGold : ""}`}
                >
                  {p.icon}
                </div>
                <span className={styles.cardNum}>{p.num}</span>
              </div>
              <h3 className={styles.cardTitle}>{p.title}</h3>
              <p className={styles.cardTagline}>{p.tagline}</p>
              <p className={styles.cardDesc}>{p.desc}</p>
              <div className={styles.listLabel}>{p.listLabel}</div>
              <ul className={styles.list}>
                {p.items.map((item) => (
                  <li key={item}>
                    <span className={styles.bullet} />
                    {item}
                  </li>
                ))}
              </ul>
              <div className={styles.cardCta}>
                <Link href="/what-we-do" className={styles.textLink}>
                  {p.cta} <ArrowRight size={16} />
                </Link>
              </div>
              <div
                className={`${styles.hexagonAccent} ${p.gold ? styles.hexGold : ""}`}
              />
            </Reveal>
          ))}
        </div>

        <div className={styles.ctaRow}>
          <Link href="/what-we-do" className="btn btn-secondary">
            Explore All Our Services
          </Link>
        </div>
      </div>
    </section>
  );
}
