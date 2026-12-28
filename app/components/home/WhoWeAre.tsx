import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import styles from "./home.module.css";

export default function WhoWeAre() {
  return (
    <section id="who-we-are" className={`${styles.section} ${styles.bgLight}`}>
      <div className="container">
        <Reveal className={styles.aboutWrap}>
          <h2 className={styles.sectionHeading}>Who We Are</h2>
          <span className={styles.eyebrow}>About Covantum</span>
          <h3 className={styles.title}>
            Healthcare Expertise. Strategic Thinking.{" "}
            <span className="text-teal">Communication That Matters.</span>
          </h3>
          <p className={styles.lead}>
            Covantum is a strategic healthcare advisory and communications firm
            built specifically for the healthcare ecosystem.
          </p>
          <p className={styles.lead}>
            Founded by healthcare professionals with experience across medical
            education, research, and digital media, we understand that
            healthcare communication requires more than conventional marketing
            expertise. It requires a deep understanding of science,
            stakeholders, and the decisions that shape the industry.
          </p>
          <p className={styles.lead}>
            We bring these disciplines together to help healthcare
            organizations communicate complex information with clarity,
            establish meaningful differentiation, and engage the audiences that
            matter.
          </p>
          <p className={styles.lead}>
            From scientific content and healthcare advisory to HCP engagement
            and digital strategy, our work is guided by precision, trust,
            impact, and integrity.
          </p>
          <div className={styles.aboutCta}>
            <Link href="/about" className="btn btn-primary">
              Discover Covantum
              <ArrowRight size={18} className={styles.btnIcon} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
