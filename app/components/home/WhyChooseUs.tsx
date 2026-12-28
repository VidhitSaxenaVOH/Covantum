import Link from "next/link";
import { ArrowRight, Stethoscope, FlaskConical, Scale, Target } from "lucide-react";
import Reveal from "./Reveal";
import styles from "./home.module.css";

const principles = [
  {
    title: "Healthcare Expertise First",
    desc: "We begin with an understanding of healthcare, clinical contexts, and the stakeholders involved. This informs how we approach every assignment.",
    icon: <Stethoscope size={36} strokeWidth={1.5} />,
  },
  {
    title: "Evidence-Led, Always",
    desc: "We value scientific accuracy and research-backed thinking. Our communication is developed with attention to the evidence supporting the message.",
    icon: <FlaskConical size={36} strokeWidth={1.5} />,
  },
  {
    title: "Integrity & Responsibility",
    desc: "We recognize the importance of scientific accuracy, transparency, and applicable regulatory and ethical considerations in healthcare communication.",
    icon: <Scale size={36} strokeWidth={1.5} />,
  },
  {
    title: "Measured by Meaningful Outcomes",
    desc: "We establish objectives before execution and evaluate performance against relevant measures, rather than focusing solely on the volume of work produced.",
    icon: <Target size={36} strokeWidth={1.5} />,
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-covantum" className={`${styles.section} ${styles.bgNavy}`}>
      {/* Old anchor kept so existing "/#values" links still land here */}
      <span id="values" aria-hidden="true" />
      <div className="container">
        <Reveal className={styles.header}>
          <h2 className={styles.sectionHeading}>Why Covantum</h2>
          <span className={styles.eyebrow}>The Covantum Difference</span>
          <h3 className={styles.title}>
            Credibility Is Built on{" "}
            <span className="text-gold">Precision.</span>
          </h3>
          <p className={styles.lead}>
            Healthcare communication carries responsibility. Every message,
            recommendation, and engagement initiative must reflect the
            complexity of the science and the expectations of the audience.
          </p>
          <p className={styles.lead}>Our approach is guided by four principles.</p>
        </Reveal>

        <div className={styles.grid4}>
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1} className={styles.principleCard}>
              <div className={styles.principleIcon}>{p.icon}</div>
              <h3 className={styles.principleTitle}>{p.title}</h3>
              <p className={styles.principleDesc}>{p.desc}</p>
            </Reveal>
          ))}
        </div>

        {/*
          Trust layer ("Expertise You Can Understand. Processes You Can Trust.")
          — per the content brief, team credentials, case studies, testimonials
          and the quality-review method are added here only after they are verified.
        */}

        <div className={styles.ctaRow}>
          <Link href="/#approach" className="btn btn-secondary">
            Learn More About Our Approach
            <ArrowRight size={18} className={styles.btnIcon} />
          </Link>
        </div>
      </div>
    </section>
  );
}
