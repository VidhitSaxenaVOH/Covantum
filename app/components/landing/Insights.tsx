"use client";

import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { articles, insightCategories } from "./content";
import { Cta, Eyebrow, FadeUp, SplitReveal } from "./ui";
import styles from "./Insights.module.css";

function ArticleCard({ tag, title, index }: { tag: string; title: string; index: number }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-7, 7]), { stiffness: 200, damping: 20 });
  const glare = useTransform(
    [mx, my],
    ([x, y]: number[]) =>
      `radial-gradient(260px circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,0.28), transparent 60%)`
  );

  return (
    <FadeUp as="li" delay={index * 0.1} className={styles.articleItem}>
      <motion.div
        className={styles.articleTilt}
        style={reduce ? undefined : { rotateX: rx, rotateY: ry }}
        onPointerMove={(e) => {
          if (reduce || e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width);
          my.set((e.clientY - r.top) / r.height);
        }}
        onPointerLeave={() => {
          mx.set(0.5);
          my.set(0.5);
        }}
      >
        <Link href="/insights" className={styles.article} data-cursor="Read">
          <div className={`${styles.articleArt} ${styles[`art${index}`]}`} aria-hidden="true">
            <svg viewBox="0 0 300 160" preserveAspectRatio="xMidYMid slice">
              {Array.from({ length: 7 }, (_, r) =>
                Array.from({ length: 12 }, (_, c) => {
                  const x = c * 28 + (r % 2 ? 14 : 0);
                  const y = r * 24 + 10;
                  return (
                    <polygon
                      key={`${r}-${c}`}
                      points={`${x},${y - 8} ${x + 7},${y - 4} ${x + 7},${y + 4} ${x},${y + 8} ${x - 7},${y + 4} ${x - 7},${y - 4}`}
                      style={{ opacity: ((r * 7 + c * (index + 3)) % 9) / 12 + 0.08 }}
                    />
                  );
                })
              )}
            </svg>
            <motion.span
              className={styles.glare}
              style={{ background: glare }}
            />
            <span className={styles.soon}>Coming soon</span>
          </div>
          <div className={styles.articleBody}>
            <span className={styles.articleTag}>{tag}</span>
            <h4 className={styles.articleTitle}>{title}</h4>
            <span className={styles.articleMore}>
              Visit Insights <ArrowUpRight size={15} aria-hidden="true" />
            </span>
          </div>
        </Link>
      </motion.div>
    </FadeUp>
  );
}

export default function Insights() {
  return (
    <section id="insights" className={styles.section} aria-labelledby="insights-title">
      <div className={styles.wrap}>
        <header className={styles.header}>
          <div className={styles.headLeft}>
            <Eyebrow>Knowledge That Moves Healthcare Forward</Eyebrow>
            <SplitReveal as="h2" id="insights-title" className={styles.title}>
              Perspectives at the Intersection of <span className={styles.teal}>Science, Strategy, and Healthcare.</span>
            </SplitReveal>
          </div>
          <FadeUp className={styles.intro}>
            <p>
              Healthcare continues to evolve. We share perspectives, research-based insights, and practical thinking
              to help healthcare organizations navigate changing communication needs and market challenges.
            </p>
          </FadeUp>
        </header>

        <ul className={styles.categories} aria-label="Editorial categories">
          {insightCategories.map((c, i) => (
            <FadeUp as="li" key={c.title} delay={i * 0.06}>
              <Link href="/insights" className={styles.category}>
                <span className={styles.catNum}>0{i + 1}</span>
                <span className={styles.catTitle}>{c.title}</span>
                <span className={styles.catBody}>{c.body}</span>
                <span className={styles.catArrow} aria-hidden="true">
                  <ArrowUpRight size={20} />
                </span>
              </Link>
            </FadeUp>
          ))}
        </ul>

        <div className={styles.articlesHead}>
          <h3 className={styles.articlesTitle}>First Articles</h3>
          <Cta href="/insights" variant="outline">
            Explore All Insights
          </Cta>
        </div>
        <ul className={styles.articles}>
          {articles.map((a, i) => (
            <ArticleCard key={a.title} tag={a.tag} title={a.title} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
