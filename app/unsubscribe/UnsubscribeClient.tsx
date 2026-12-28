"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, MailX } from "lucide-react";
import { unsubscribeNewsletter } from "@/lib/api";
import styles from "./unsubscribe.module.css";

type State = "confirm" | "working" | "done" | "error";

export default function UnsubscribeClient() {
  const token = useSearchParams().get("token") || "";
  const [state, setState] = useState<State>(token ? "confirm" : "error");
  const [message, setMessage] = useState(
    token ? "" : "This unsubscribe link is not complete. Please use the link from our email."
  );

  // A button click is needed on purpose: some email scanners open links
  // automatically, and that must not unsubscribe anyone.
  const handleUnsubscribe = async () => {
    setState("working");
    try {
      const res = await unsubscribeNewsletter(token);
      setMessage(res.message);
      setState("done");
    } catch (err) {
      setMessage(err instanceof Error && err.message ? err.message : "Something went wrong. Please try again.");
      setState("error");
    }
  };

  if (state === "done") {
    return (
      <div role="status">
        <CheckCircle2 size={48} className={styles.iconOk} aria-hidden="true" />
        <h1 className={styles.title}>You are unsubscribed</h1>
        <p className={styles.text}>{message}</p>
        <p className={styles.text}>Changed your mind? You can subscribe again any time from the footer of our website.</p>
        <Link href="/" className="btn btn-primary">Back to Home</Link>
      </div>
    );
  }

  if (state === "error") {
    return (
      <div role="alert">
        <MailX size={48} className={styles.iconError} aria-hidden="true" />
        <h1 className={styles.title}>We could not unsubscribe you</h1>
        <p className={styles.text}>{message}</p>
        <p className={styles.text}>
          If this keeps happening, email us at{" "}
          <a href="mailto:contact@covantum.com" className={styles.link}>contact@covantum.com</a> and we will remove you.
        </p>
        <div className={styles.actions}>
          {token && (
            <button type="button" className="btn btn-primary" onClick={handleUnsubscribe}>
              Try Again
            </button>
          )}
          <Link href="/" className="btn btn-secondary">Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <MailX size={48} className={styles.iconGold} aria-hidden="true" />
      <h1 className={styles.title}>Unsubscribe from Covantum Insights?</h1>
      <p className={styles.text}>
        You will stop receiving our newsletter emails. You can subscribe again at any time.
      </p>
      <div className={styles.actions}>
        <button
          type="button"
          className="btn btn-primary"
          onClick={handleUnsubscribe}
          disabled={state === "working"}
        >
          {state === "working" ? "Unsubscribing..." : "Yes, Unsubscribe Me"}
        </button>
        <Link href="/" className="btn btn-secondary">Keep Me Subscribed</Link>
      </div>
    </div>
  );
}
