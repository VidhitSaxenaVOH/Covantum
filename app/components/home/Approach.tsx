import Reveal from "./Reveal";
import styles from "./home.module.css";

const steps = [
  {
    num: "01",
    title: "Understand",
    desc: "We begin by understanding your organization, the scientific context, your target audiences, and the challenge you want to address.",
  },
  {
    num: "02",
    title: "Strategize",
    desc: "We translate those insights into a focused strategy, defining the messaging, communication priorities, and engagement direction.",
  },
  {
    num: "03",
    title: "Create & Execute",
    desc: "Our team develops and executes the relevant scientific, strategic, educational, and digital communication initiatives.",
  },
  {
    num: "04",
    title: "Review & Measure",
    desc: "We review the work against agreed quality standards and evaluate performance against the objectives established at the beginning of the engagement.",
  },
];

export default function Approach() {
  return (
    <section id="approach" className={`${styles.section} ${styles.bgSurface}`}>
      <div className="container">
        <Reveal className={styles.header}>
          <h2 className={styles.sectionHeading}>Our Approach</h2>
          <span className={styles.eyebrow}>How We Work</span>
          <h3 className={styles.title}>
            A Structured Path From{" "}
            <span className="text-teal">Complexity to Clarity.</span>
          </h3>
          <p className={styles.lead}>
            We combine scientific understanding, strategic thinking, and
            effective communication through a collaborative approach designed
            around your objectives.
          </p>
        </Reveal>

        <div className={styles.steps}>
          {steps.map((s, i) => (
            <Reveal key={s.num} delay={i * 0.12} className={styles.step}>
              <div className={styles.stepNum}>{s.num}</div>
              <p className={styles.stepLabel}>Step {s.num}</p>
              <h3 className={styles.stepTitle}>{s.title}</h3>
              <p className={styles.stepDesc}>{s.desc}</p>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className={styles.closing}>
            Every engagement is different. Our commitment to precision,
            collaboration, and meaningful outcomes remains consistent.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
