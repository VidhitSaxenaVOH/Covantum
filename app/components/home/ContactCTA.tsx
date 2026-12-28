"use client";

import { useState } from "react";
import { sendInquiry } from "@/lib/api";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Reveal from "./Reveal";
import styles from "./home.module.css";

const organizationTypes = [
  "Pharmaceutical & Biotech",
  "Medtech & Diagnostics",
  "Digital Health & Health-Tech",
  "Healthcare Provider",
  "Healthcare Services",
  "Other",
];

const interestAreas = [
  "Healthcare Advisory",
  "Scientific Communications",
  "HCP Engagement",
  "Digital Strategy & Communications",
  "Other",
];

interface InquiryPayload {
  fullName: string;
  email: string;
  organization: string;
  jobTitle: string;
  organizationType: string;
  areaOfInterest: string;
  message: string;
  privacyConsent: boolean;
}

const emptyForm: InquiryPayload = {
  fullName: "",
  email: "",
  organization: "",
  jobTitle: "",
  organizationType: "",
  areaOfInterest: "",
  message: "",
  privacyConsent: false,
};

// Saves the inquiry in the VOH backend (Covantum's own table) and emails the team.
function submitInquiry(payload: InquiryPayload, website: string) {
  return sendInquiry({
    source: "home",
    full_name: payload.fullName.trim(),
    email: payload.email.trim(),
    organization: payload.organization.trim(),
    job_title: payload.jobTitle.trim(),
    organization_type: payload.organizationType,
    area_of_interest: payload.areaOfInterest,
    message: payload.message.trim(),
    consent: payload.privacyConsent,
    website,
  });
}

export default function ContactCTA() {
  const [form, setForm] = useState<InquiryPayload>(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  // Hidden anti-spam field: people never see it, bots fill it in.
  const [website, setWebsite] = useState("");

  const update = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const next =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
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
      await submitInquiry(form, website);
      setSubmitted(true);
      setForm(emptyForm);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact-cta" className={`${styles.section} ${styles.bgSurface}`}>
      <div className="container">
        <div className={styles.ctaLayout}>
          <Reveal className={styles.headerLeft}>
            <span className={styles.eyebrow}>
              Let&apos;s Create Meaningful Impact Together
            </span>
            <h2 className={styles.title}>
              Your Next Healthcare Challenge Deserves a{" "}
              <span className="text-gold">Clear Strategy.</span>
            </h2>
            <p className={styles.lead}>
              Whether you&apos;re developing a scientific narrative,
              strengthening your market positioning, planning an HCP engagement
              initiative, or building your digital presence, Covantum brings
              the expertise and strategic thinking to help you move forward.
            </p>
            <p className={styles.lead}>Let&apos;s start with a conversation.</p>
            <div className={styles.accentLine} />
            <div className={styles.ctaButtons}>
              <Link href="/#inquiry" className="btn btn-primary">
                Discuss Your Project
                <ArrowRight size={18} className={styles.btnIcon} />
              </Link>
              <Link href="/contact" className="btn btn-secondary">
                Speak With Our Team
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div id="inquiry" className={styles.formCard}>
              {submitted ? (
                <div className={styles.success} role="status">
                  <CheckCircle2 size={48} className={styles.successIcon} />
                  <p className={styles.successText}>
                    Thank you for reaching out to Covantum. Your inquiry has
                    been received. Our team will review your message and get
                    back to you.
                  </p>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <>
                  <h3 className={styles.formTitle}>Tell Us About Your Project</h3>
                  <form className={styles.form} onSubmit={handleSubmit}>
                    <div className={styles.formRow}>
                      <Field label="Full Name">
                        <input
                          className={styles.input}
                          name="fullName"
                          maxLength={255}
                          value={form.fullName}
                          onChange={update}
                          required
                          autoComplete="name"
                        />
                      </Field>
                      <Field label="Business Email">
                        <input
                          className={styles.input}
                          type="email"
                          name="email"
                          maxLength={255}
                          value={form.email}
                          onChange={update}
                          required
                          autoComplete="email"
                        />
                      </Field>
                    </div>

                    <div className={styles.formRow}>
                      <Field label="Organization">
                        <input
                          className={styles.input}
                          name="organization"
                          maxLength={255}
                          value={form.organization}
                          onChange={update}
                          required
                          autoComplete="organization"
                        />
                      </Field>
                      <Field label="Job Title">
                        <input
                          className={styles.input}
                          name="jobTitle"
                          maxLength={255}
                          value={form.jobTitle}
                          onChange={update}
                          required
                          autoComplete="organization-title"
                        />
                      </Field>
                    </div>

                    <div className={styles.formRow}>
                      <Field label="Organization Type">
                        <select
                          className={styles.select}
                          name="organizationType"
                          value={form.organizationType}
                          onChange={update}
                          required
                        >
                          <option value="" disabled>
                            Select type
                          </option>
                          {organizationTypes.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </Field>
                      <Field label="Area of Interest">
                        <select
                          className={styles.select}
                          name="areaOfInterest"
                          value={form.areaOfInterest}
                          onChange={update}
                          required
                        >
                          <option value="" disabled>
                            Select area
                          </option>
                          {interestAreas.map((a) => (
                            <option key={a} value={a}>
                              {a}
                            </option>
                          ))}
                        </select>
                      </Field>
                    </div>

                    <Field label="Tell Us About Your Project">
                      <textarea
                        className={styles.textarea}
                        name="message"
                        maxLength={5000}
                        value={form.message}
                        onChange={update}
                        required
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
                      <span>
                        I agree to the{" "}
                        <Link href="/privacy-policy">Privacy Policy</Link> and
                        consent to Covantum contacting me about my inquiry.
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

                    {error && (
                      <p className={styles.formError} role="alert">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className={`btn btn-primary ${styles.submitBtn}`}
                      disabled={submitting}
                    >
                      {submitting ? "Submitting..." : "Submit Inquiry"}
                    </button>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className={styles.field}>
      <span className={styles.fieldLabel}>{label}</span>
      {children}
    </label>
  );
}
