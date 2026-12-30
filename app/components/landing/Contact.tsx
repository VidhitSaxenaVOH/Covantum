"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Mail, Phone, MapPin } from "lucide-react";
import { sendInquiry } from "@/lib/api";
import { interestAreas, organizationTypes } from "./content";
import { PREFILL_EVENT, scrollToId, type InquiryPrefill } from "./scroll";
import { Cta, Eyebrow, FadeUp, SplitReveal } from "./ui";
import styles from "./Contact.module.css";

interface FormState {
  fullName: string;
  email: string;
  organization: string;
  jobTitle: string;
  organizationType: string;
  areaOfInterest: string;
  message: string;
  privacyConsent: boolean;
}

const EMPTY: FormState = {
  fullName: "",
  email: "",
  organization: "",
  jobTitle: "",
  organizationType: "",
  areaOfInterest: "",
  message: "",
  privacyConsent: false,
};

export default function Contact() {
  const reduce = useReducedMotion();
  const [form, setForm] = useState<FormState>(EMPTY);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [flash, setFlash] = useState<string[]>([]);
  // Hidden anti-spam field: people never see it, bots fill it in.
  const [website, setWebsite] = useState("");
  const firstField = useRef<HTMLInputElement>(null);

  // Industry / practice CTAs elsewhere on the page pre-select options here.
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const detail = (e as CustomEvent<InquiryPrefill>).detail || {};
      setSubmitted(false);
      setForm((f) => ({
        ...f,
        organizationType: detail.organizationType ?? f.organizationType,
        areaOfInterest: detail.areaOfInterest ?? f.areaOfInterest,
      }));
      const changed = Object.keys(detail).filter((k) => detail[k as keyof InquiryPrefill]);
      setFlash(changed);
      window.setTimeout(() => setFlash([]), 2200);
    };
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, []);

  const update = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const next = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    setForm((f) => ({ ...f, [name]: next }));
    if (error) setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.privacyConsent) {
      setError("Please accept the Privacy Policy to continue.");
      return;
    }
    try {
      setSubmitting(true);
      await sendInquiry({
        source: "home",
        full_name: form.fullName.trim(),
        email: form.email.trim(),
        organization: form.organization.trim(),
        job_title: form.jobTitle.trim(),
        organization_type: form.organizationType,
        area_of_interest: form.areaOfInterest,
        message: form.message.trim(),
        consent: form.privacyConsent,
        website,
      });
      setSubmitted(true);
      setForm(EMPTY);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const focusForm = () => {
    setSubmitted(false);
    scrollToId("inquiry");
    window.setTimeout(() => firstField.current?.focus({ preventScroll: true }), 900);
  };

  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-title">
      <div className={styles.decor} aria-hidden="true">
        <svg viewBox="0 0 600 600">
          <polygon points="300,20 542,160 542,440 300,580 58,440 58,160" />
          <polygon points="300,90 482,195 482,405 300,510 118,405 118,195" />
          <polygon points="300,160 421,230 421,370 300,440 179,370 179,230" />
        </svg>
      </div>

      <div className={styles.wrap}>
        <div className={styles.left}>
          <Eyebrow tone="light">Let&apos;s Create Meaningful Impact Together</Eyebrow>
          <SplitReveal as="h2" id="contact-title" className={styles.title}>
            Your Next Healthcare Challenge Deserves a <span className={styles.accent}>Clear Strategy.</span>
          </SplitReveal>
          <FadeUp>
            <p className={styles.lead}>
              Whether you&apos;re developing a scientific narrative, strengthening your market positioning, planning
              an HCP engagement initiative, or building your digital presence, Covantum brings the expertise and
              strategic thinking to help you move forward.
            </p>
          </FadeUp>
          <FadeUp delay={0.08}>
            <p className={styles.conversation}>Let&apos;s start with a conversation.</p>
          </FadeUp>
          <FadeUp delay={0.14} className={styles.ctas}>
            <Cta variant="light" onClick={focusForm}>
              Discuss Your Project
            </Cta>
            <Cta href="/contact" variant="ghostLight">
              Speak With Our Team
            </Cta>
          </FadeUp>
          <FadeUp delay={0.2}>
            <ul className={styles.details}>
              <li>
                <Mail size={16} aria-hidden="true" />
                <a href="mailto:contact@covantum.com">contact@covantum.com</a>
              </li>
              <li>
                <Phone size={16} aria-hidden="true" />
                <a href="tel:+919599193575">+91 95991 93575</a>
              </li>
              <li>
                <MapPin size={16} aria-hidden="true" />
                <span>104, First Floor, Tower B, Unitech Business Zone, Sector 50, Gurgaon, Haryana 122018, India</span>
              </li>
            </ul>
          </FadeUp>
        </div>

        <FadeUp delay={0.1} className={styles.right}>
          <div id="inquiry" className={styles.card}>
            <AnimatePresence mode="wait" initial={false}>
              {submitted ? (
                <motion.div
                  key="done"
                  className={styles.success}
                  role="status"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <svg viewBox="0 0 80 80" className={styles.check} aria-hidden="true">
                    <motion.circle
                      cx="40"
                      cy="40"
                      r="36"
                      initial={reduce ? false : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.8, ease: "easeInOut" }}
                    />
                    <motion.path
                      d="M25 41 L36 52 L56 30"
                      initial={reduce ? false : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.5, delay: 0.6, ease: "easeOut" }}
                    />
                  </svg>
                  <p className={styles.successText}>
                    Thank you for reaching out to Covantum. Your inquiry has been received. Our team will review your
                    message and get back to you.
                  </p>
                  <Cta variant="outline" onClick={() => setSubmitted(false)}>
                    Send Another Inquiry
                  </Cta>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className={styles.form}
                  onSubmit={handleSubmit}
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  aria-labelledby="inquiry-title"
                >
                  <h3 id="inquiry-title" className={styles.formTitle}>
                    Inquiry form
                  </h3>
                  <div className={styles.row}>
                    <Field label="Full Name" filled={!!form.fullName}>
                      <input
                        ref={firstField}
                        name="fullName"
                        maxLength={255}
                        value={form.fullName}
                        onChange={update}
                        required
                        autoComplete="name"
                        placeholder=" "
                      />
                    </Field>
                    <Field label="Business Email" filled={!!form.email}>
                      <input
                        type="email"
                        name="email"
                        maxLength={255}
                        value={form.email}
                        onChange={update}
                        required
                        autoComplete="email"
                        placeholder=" "
                      />
                    </Field>
                  </div>
                  <div className={styles.row}>
                    <Field label="Organization" filled={!!form.organization}>
                      <input
                        name="organization"
                        maxLength={255}
                        value={form.organization}
                        onChange={update}
                        required
                        autoComplete="organization"
                        placeholder=" "
                      />
                    </Field>
                    <Field label="Job Title" filled={!!form.jobTitle}>
                      <input
                        name="jobTitle"
                        maxLength={255}
                        value={form.jobTitle}
                        onChange={update}
                        required
                        autoComplete="organization-title"
                        placeholder=" "
                      />
                    </Field>
                  </div>
                  <div className={styles.row}>
                    <Field
                      label="Organization Type"
                      filled={!!form.organizationType}
                      select
                      flash={flash.includes("organizationType")}
                    >
                      <select name="organizationType" value={form.organizationType} onChange={update} required>
                        <option value="" disabled hidden></option>
                        {organizationTypes.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field
                      label="Area of Interest"
                      filled={!!form.areaOfInterest}
                      select
                      flash={flash.includes("areaOfInterest")}
                    >
                      <select name="areaOfInterest" value={form.areaOfInterest} onChange={update} required>
                        <option value="" disabled hidden></option>
                        {interestAreas.map((a) => (
                          <option key={a} value={a}>
                            {a}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>
                  <Field label="Tell Us About Your Project" filled={!!form.message}>
                    <textarea
                      name="message"
                      maxLength={5000}
                      rows={4}
                      value={form.message}
                      onChange={update}
                      required
                      placeholder=" "
                    />
                  </Field>

                  <label className={styles.consent}>
                    <input
                      type="checkbox"
                      name="privacyConsent"
                      checked={form.privacyConsent}
                      onChange={update}
                      required
                    />
                    <span className={styles.box} aria-hidden="true">
                      <svg viewBox="0 0 16 16">
                        <path d="M3.5 8.5 L6.5 11.5 L12.5 4.5" />
                      </svg>
                    </span>
                    <span>
                      I agree to the <Link href="/privacy-policy">Privacy Policy</Link> and consent to Covantum
                      contacting me about my inquiry.
                    </span>
                  </label>

                  <input
                    type="text"
                    name="website"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    className={styles.honeypot}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  <AnimatePresence>
                    {error && (
                      <motion.p
                        className={styles.error}
                        role="alert"
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                      >
                        {error}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  <div className={styles.submit}>
                    <Cta type="submit" disabled={submitting}>
                      {submitting ? "Submitting…" : "Submit Inquiry"}
                    </Cta>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

function Field({
  label,
  children,
  filled,
  select,
  flash,
}: {
  label: string;
  children: React.ReactNode;
  filled: boolean;
  select?: boolean;
  flash?: boolean;
}) {
  return (
    <label
      className={`${styles.field} ${filled ? styles.filled : ""} ${select ? styles.isSelect : ""} ${flash ? styles.flash : ""}`}
    >
      {children}
      <span className={styles.label}>{label}</span>
      {select && <ChevronDown size={16} className={styles.chev} aria-hidden="true" />}
      <span className={styles.underline} aria-hidden="true" />
    </label>
  );
}
