import type { Metadata } from "next";
import { Suspense } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import UnsubscribeClient from "./UnsubscribeClient";
import styles from "./unsubscribe.module.css";

export const metadata: Metadata = {
  title: "Unsubscribe | Covantum",
  robots: { index: false, follow: false },
};

export default function UnsubscribePage() {
  return (
    <>
      <Header />
      <main className={styles.page}>
        <div className={styles.card}>
          {/* The token comes from the address bar, so this part runs in the browser. */}
          <Suspense fallback={<p className={styles.text}>Loading...</p>}>
            <UnsubscribeClient />
          </Suspense>
        </div>
      </main>
      <Footer />
    </>
  );
}
