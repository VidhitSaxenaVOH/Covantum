import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import styles from "./home.module.css";

const categories = [
  {
    title: "Scientific Communications",
    desc: "Understanding evidence, scientific narratives, medical writing, and publications.",
  },
  {
    title: "HCP Engagement",
    desc: "Exploring meaningful healthcare professional engagement and clinician education.",
  },
  {
    title: "Healthcare Strategy",
    desc: "Understanding positioning, differentiation, stakeholder needs, and market opportunities.",
  },
  {
    title: "Digital Health & Innovation",
    desc: "Exploring digital communication, health-tech positioning, and healthcare marketing.",
  },
];

const articles = [
  {
    tag: "Scientific Communications",
    title: "From Complex Evidence to Clear Communication: A Practical Framework",
  },
  {
    tag: "HCP Engagement",
    title: "What Makes an Effective Healthcare Professional Engagement Strategy?",
  },
  {
    tag: "Digital Health & Innovation",
    title: "Building a Differentiated Brand in the Digital Health Market",
  },
];

export default function Insights() {
  return (
    <section id="insights" className={`${styles.section} ${styles.bgDark}`}>
      <div className="container">
        <Reveal className={styles.header}>
          <h2 className={styles.sectionHeading}>Insights &amp; Perspectives</h2>
          <span className={styles.eyebrow}>
            Knowledge That Moves Healthcare Forward
          </span>
          <h3 className={styles.title}>
            Perspectives at the Intersection of{" "}
            <span className="text-gold">Science, Strategy, and Healthcare.</span>
          </h3>
          <p className={styles.lead}>
            Healthcare continues to evolve. We share perspectives,
            research-based insights, and practical thinking to help healthcare
            organizations navigate changing communication needs and market
            challenges.
          </p>
        </Reveal>

        <div className={styles.grid4}>
          {categories.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08} className={styles.categoryCard}>
              <h3 className={styles.categoryTitle}>{c.title}</h3>
              <p className={styles.categoryDesc}>{c.desc}</p>
            </Reveal>
          ))}
        </div>

        <h3 className={styles.subHeading}>Coming Soon</h3>
        <div className={styles.grid3}>
          {articles.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.1} className={styles.articleCard}>
              <span className={styles.articleTag}>{a.tag}</span>
              <h4 className={styles.articleTitle}>{a.title}</h4>
              <p className={styles.articleSoon}>Article coming soon</p>
            </Reveal>
          ))}
        </div>

        <div className={styles.ctaRow}>
          <Link href="/insights" className="btn btn-secondary">
            Explore All Insights
            <ArrowRight size={18} className={styles.btnIcon} />
          </Link>
        </div>
      </div>
    </section>
  );
}
