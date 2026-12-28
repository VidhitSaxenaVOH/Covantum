import Link from "next/link";
import { ArrowRight, Activity, Dna, Smartphone } from "lucide-react";
import Reveal from "./Reveal";
import styles from "./home.module.css";

const industries = [
  {
    num: "01",
    title: "Medtech & Diagnostics",
    tagline:
      "Communicate with clinical differentiation. Strengthen market understanding.",
    desc: "We help medical technology and diagnostics organizations communicate their clinical value, build compelling product narratives, and develop meaningful engagement strategies for healthcare professionals.",
    items: [
      "Clinical value communication",
      "Product and brand positioning",
      "Physician education",
      "HCP engagement",
      "Launch communication",
    ],
    cta: "Discuss Your Medtech Challenge",
    icon: <Activity size={28} />,
    gold: false,
  },
  {
    num: "02",
    title: "Emerging Biotech & Life Sciences",
    tagline: "Make complex science easier to understand and communicate.",
    desc: "We support emerging biotechnology and life sciences organizations in translating scientific evidence into credible narratives, educational content, and publication-focused communication.",
    items: [
      "Scientific communications",
      "Medical writing and publications",
      "Evidence-based narratives",
      "Medical education content",
      "Scientific stakeholder engagement",
    ],
    cta: "Discuss Your Scientific Communication Needs",
    icon: <Dna size={28} />,
    gold: true,
  },
  {
    num: "03",
    title: "Digital Health & Health-Tech",
    tagline: "Build credibility around healthcare innovation.",
    desc: "We help digital health and health-tech companies communicate their value proposition, establish differentiated market positioning, and strengthen their digital presence.",
    items: [
      "Healthcare brand positioning",
      "Digital communication strategy",
      "Website messaging and content",
      "SEO and thought leadership",
      "Healthcare audience engagement",
    ],
    cta: "Discuss Your Digital Health Strategy",
    icon: <Smartphone size={28} />,
    gold: false,
  },
];

export default function Industries() {
  return (
    <section id="industries" className={`${styles.section} ${styles.bgDark}`}>
      {/* Old anchor kept so existing "/#who-we-serve" links still land here */}
      <span id="who-we-serve" aria-hidden="true" />
      <div className="container">
        <Reveal className={styles.header}>
          <h2 className={styles.sectionHeading}>Who We Serve</h2>
          <span className={styles.eyebrow}>Industries We Support</span>
          <h3 className={styles.title}>
            Specialized Expertise for{" "}
            <span className="text-gold">Organizations Shaping Healthcare.</span>
          </h3>
          <p className={styles.lead}>
            Every healthcare segment faces different challenges. From
            communicating clinical evidence to establishing market credibility,
            the right strategy starts with understanding the audience and its
            needs.
          </p>
          <p className={styles.lead}>
            Covantum works with organizations across the healthcare and life
            sciences ecosystem.
          </p>
        </Reveal>

        <div className={styles.grid3}>
          {industries.map((ind, i) => (
            <Reveal key={ind.num} delay={i * 0.1} className={styles.card}>
              <div className={styles.cardTop}>
                <div
                  className={`${styles.iconWrapper} ${ind.gold ? styles.iconGold : ""}`}
                >
                  {ind.icon}
                </div>
                <span className={styles.cardNum}>{ind.num}</span>
              </div>
              <h3 className={styles.cardTitle}>{ind.title}</h3>
              <p className={styles.cardTagline}>{ind.tagline}</p>
              <p className={styles.cardDesc}>{ind.desc}</p>
              <div className={styles.listLabel}>Areas of support</div>
              <ul className={styles.list}>
                {ind.items.map((item) => (
                  <li key={item}>
                    <span className={styles.bullet} />
                    {item}
                  </li>
                ))}
              </ul>
              <div className={styles.cardCta}>
                <Link href="/#inquiry" className={styles.textLink}>
                  {ind.cta} <ArrowRight size={16} />
                </Link>
              </div>
              <div
                className={`${styles.hexagonAccent} ${ind.gold ? styles.hexGold : ""}`}
              />
            </Reveal>
          ))}
        </div>

        <p className={styles.note}>
          Our work also extends to pharmaceutical companies and established life
          sciences organizations across the broader healthcare industry.
        </p>
      </div>
    </section>
  );
}
