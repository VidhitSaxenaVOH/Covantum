"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Microscope,
  Stethoscope,
  ShieldCheck,
  Target,
} from "lucide-react";
import styles from "./HeroSection.module.css";

const textVariant: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.8,
      ease: [0.215, 0.61, 0.355, 1],
    },
  }),
};

const hexagons = [
  { color: "#D4AF5A", size: 180, top: "15%", left: "78%", duration: 18 },
  { color: "#2A9D8F", size: 150, top: "60%", left: "72%", duration: 15 },
  { color: "#002B5B", size: 220, top: "35%", left: "90%", duration: 22 },
  { color: "#D4AF5A", size: 120, top: "80%", left: "85%", duration: 17 },
  { color: "#2A9D8F", size: 90, top: "25%", left: "85%", duration: 12 },
  { color: "#002B5B", size: 140, top: "10%", left: "95%", duration: 19 },
];

const pillars = [
  {
    title: "Evidence-Led Thinking",
    desc: "Grounded in science, research, and clinical understanding.",
    icon: <Microscope size={26} strokeWidth={1.6} />,
  },
  {
    title: "Healthcare Expertise First",
    desc: "Built around the complexities of the healthcare ecosystem.",
    icon: <Stethoscope size={26} strokeWidth={1.6} />,
  },
  {
    title: "Compliance-Conscious Approach",
    desc: "Respecting scientific accuracy and applicable regulatory and ethical considerations.",
    icon: <ShieldCheck size={26} strokeWidth={1.6} />,
  },
  {
    title: "Outcome-Oriented Strategy",
    desc: "Focused on meaningful progress, not simply the volume of deliverables.",
    icon: <Target size={26} strokeWidth={1.6} />,
  },
];

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      {/* Background */}
      <div className={styles.bgWrapper}>
        <div className={styles.gradientOrbPrimary}></div>
        <div className={styles.gradientOrbSecondary}></div>
      </div>

      {/* Hexagon Layer */}
      <div className={styles.hexLayer}>
        {hexagons.map((hex, index) => (
          <motion.div
            key={index}
            animate={{
              y: [0, -25, 0],
              rotate: [0, 15, 0],
              opacity: [0.1, 0.4, 0.1],
            }}
            transition={{
              duration: hex.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              position: "absolute",
              top: hex.top,
              left: hex.left,
              transform: "translate(-50%, -50%)",
            }}
          >
            <svg width={hex.size} height={hex.size} viewBox="0 0 100 100">
              <polygon
                points="25,5 75,5 100,50 75,95 25,95 0,50"
                fill="transparent"
                stroke={hex.color}
                strokeWidth="4"
                opacity="0.7"
                style={{ filter: `drop-shadow(0 0 12px ${hex.color})` }}
              />
            </svg>
          </motion.div>
        ))}

        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -20, 0],
              opacity: [0.1, 1, 0.1],
              scale: [1, 1.4, 1],
            }}
            transition={{
              duration: 3 + (i % 5),
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              position: "absolute",
              width: 4,
              height: 4,
              borderRadius: "50%",
              top: `${(i * 17) % 100}%`,
              left: `${60 + ((i * 23) % 40)}%`,
              background:
                i % 3 === 0 ? "#D4AF5A" : i % 3 === 1 ? "#2A9D8F" : "#002B5B",
              boxShadow: "0 0 10px currentColor",
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className={styles.container}>
        <div className={styles.content}>
          <motion.div
            initial="hidden"
            animate="visible"
            custom={0}
            variants={textVariant}
            className={styles.eyebrow}
          >
            Science-Led Healthcare Strategy &amp; Communication
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="visible"
            custom={1}
            variants={textVariant}
            className={styles.title}
          >
            Turn Complex Healthcare Evidence Into{" "}
            <span className="text-gold">Clear,</span>{" "}
            <span className="text-teal">Credible Action.</span>
          </motion.h1>

          <motion.div
            initial="hidden"
            animate="visible"
            custom={2}
            variants={textVariant}
          >
            <p className={styles.subtitle}>
              Covantum partners with life sciences, medtech, and digital health
              organizations to translate complex science into meaningful
              communication, strengthen market positioning, and build
              engagement with the healthcare audiences that matter.
            </p>
            <p className={styles.subtitleSecondary}>
              We bring together scientific understanding, strategic thinking,
              and communication expertise to help healthcare organizations move
              forward with clarity and confidence.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            custom={3}
            variants={textVariant}
            className={styles.ctaGroup}
          >
            <Link href="/#inquiry" className="btn btn-primary">
              Discuss a Project
              <ArrowRight size={18} className={styles.btnIcon} />
            </Link>

            <Link href="/#what-we-do" className="btn btn-secondary">
              Explore Our Expertise
            </Link>
          </motion.div>

          <motion.p
            initial="hidden"
            animate="visible"
            custom={4}
            variants={textVariant}
            className={styles.brandStatement}
          >
            Precision <span className="text-gold">Thinking.</span> Proven{" "}
            <span className="text-teal">Outcomes.</span>
          </motion.p>
        </div>

        {/* Four supporting pillars */}
        <motion.div
          initial="hidden"
          animate="visible"
          custom={5}
          variants={textVariant}
          className={styles.pillars}
        >
          {pillars.map((pillar) => (
            <div key={pillar.title} className={styles.pillar}>
              <div className={styles.pillarIcon}>{pillar.icon}</div>
              <h3 className={styles.pillarTitle}>{pillar.title}</h3>
              <p className={styles.pillarDesc}>{pillar.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
