"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaLinkedin, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import styles from "./Footer.module.css";
import { subscribeNewsletter } from "@/lib/api";

const whatWeDo = [
  "Healthcare Advisory",
  "Scientific Communications",
  "HCP Engagement",
  "Digital Strategy & Communications",
];

const industries = [
  "Pharma & Biotech",
  "Medtech & Diagnostics",
  "Digital Health & Health-Tech",
];

const company = [
  { label: "About Covantum", href: "/about" },
  { label: "Our Approach", href: "/#approach" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [thanksText, setThanksText] = useState("Thank you for subscribing.");
  const [subscribeError, setSubscribeError] = useState("");
  // Hidden anti-spam field: people never see it, bots fill it in.
  const [website, setWebsite] = useState("");

  // Saves the email in the VOH backend (Covantum's own subscriber list).
  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribing(true);
    setSubscribeError("");
    try {
      const res = await subscribeNewsletter(email.trim(), website);
      setThanksText(
        res.status === "already_subscribed"
          ? "You are already subscribed. Thank you!"
          : res.status === "resubscribed"
            ? "Welcome back! Your subscription is active again."
            : "Thank you for subscribing."
      );
      setSubscribed(true);
      setEmail("");
    } catch (err) {
      setSubscribeError(
        err instanceof Error && err.message ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.topSection}>
        <div className={styles.container}>
          <div className={styles.footerGrid}>
            {/* Brand column */}
            <div className={styles.logoSection}>
              <Image
                src="/cov_logo.png"
                alt="Covantum Logo"
                width={224}
                height={79}
                style={{
                  filter: "brightness(0) invert(1)",
                  display: "block",
                  marginLeft: 0,
                }}
              />
              <p className={styles.tagline}>
                Precision Thinking. Proven Outcomes.
              </p>
              <p className={styles.companyDesc}>
                A strategic healthcare advisory and communications firm helping
                healthcare organizations translate complex knowledge into clear,
                credible, and meaningful communication.
              </p>
            </div>

            <div className={styles.linkGroup}>
              <h4>What We Do</h4>
              <ul>
                {whatWeDo.map((item) => (
                  <li key={item}>
                    <Link href="/#what-we-do">{item}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.linkGroup}>
              <h4>Industries</h4>
              <ul>
                {industries.map((item) => (
                  <li key={item}>
                    <Link href="/#industries">{item}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.linkGroup}>
              <h4>Company</h4>
              <ul>
                {company.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.linkGroup}>
              <h4>Connect With Us</h4>
              <div className={styles.contactInfo}>
                <FaMapMarkerAlt size={15} style={{ color: "var(--color-gold)", marginTop: 4 }} />
                <ul className={styles.addressList}>
                  <li>104, First Floor, Tower B,</li>
                  <li>Unitech Business Zone, Sector 50,</li>
                  <li>Gurgaon, Haryana 122018, India</li>
                </ul>
              </div>
              <div className={styles.contactInfo}>
                <FaEnvelope size={15} style={{ color: "var(--color-gold)" }} />
                <Link href="mailto:contact@covantum.com">contact@covantum.com</Link>
              </div>
              <div className={styles.contactInfo}>
                <FaPhoneAlt size={14} style={{ color: "var(--color-gold)" }} />
                <Link href="tel:+919599193575">+91 95991 93575</Link>
              </div>
              <div className={styles.contactInfo}>
                <FaLinkedin size={16} style={{ color: "#0A66C2" }} />
                <Link
                  href="https://www.linkedin.com/company/vohglobal/?viewAsMember=true"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </Link>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className={styles.newsletter}>
            <div>
              <h4 className={styles.newsletterTitle}>
                Insights Worth Staying Connected For.
              </h4>
              <p className={styles.newsletterText}>
                Receive perspectives on healthcare strategy, scientific
                communication, and industry developments.
              </p>
            </div>
            {subscribed ? (
              <p className={styles.newsletterThanks} role="status">
                {thanksText}
              </p>
            ) : (
              <div className={styles.newsletterFormWrap}>
              <form className={styles.newsletterForm} onSubmit={handleSubscribe}>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribeError) setSubscribeError("");
                  }}
                  maxLength={255}
                  placeholder="Business Email"
                  aria-label="Business Email"
                  className={styles.newsletterInput}
                />
                <button
                  type="submit"
                  className="btn btn-secondary"
                  disabled={subscribing}
                >
                  {subscribing ? "..." : "Subscribe"}
                </button>
                <input
                  type="text"
                  name="website"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className={styles.newsletterHoneypot}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />
              </form>
              {subscribeError && (
                <p className={styles.newsletterError} role="alert">
                  {subscribeError}
                </p>
              )}
              </div>
            )}
          </div>

          {/* Legal links */}
          <div className={styles.bottomLinks}>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <span className={styles.dot}>•</span>
            <Link href="/terms-and-conditions">Terms of Use</Link>
            <span className={styles.dot}>•</span>
            <Link href="/cookie-policy">Cookie Settings</Link>
            <span className={styles.dot}>•</span>
            <Link href="/medical-disclaimer">Medical Disclaimer</Link>
            <span className={styles.dot}>•</span>
            <Link href="/ai-use-policy">AI &amp; Generative AI Use Policy</Link>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        Covantum, a unit of VOH Mediatech Private Limited. &copy;{" "}
        {new Date().getFullYear()} VOH Mediatech Private Limited. All rights
        reserved.
      </div>
    </footer>
  );
}
