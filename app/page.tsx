import type { Metadata } from "next";
import Footer from "./components/Footer";
import { inter, plex } from "./components/landing/fonts";
import LandingShell from "./components/landing/LandingShell";
import SiteNav from "./components/landing/SiteNav";
import Hero from "./components/landing/Hero";
import TaglineBand from "./components/landing/TaglineBand";
import About from "./components/landing/About";
import Practices from "./components/landing/Practices";
import Industries from "./components/landing/Industries";
import Difference from "./components/landing/Difference";
import Approach from "./components/landing/Approach";
import Insights from "./components/landing/Insights";
import Contact from "./components/landing/Contact";

export const metadata: Metadata = {
  title: "Covantum | Science-Led Healthcare Strategy & Communication",
  description:
    "Covantum partners with life sciences, medtech, and digital health organizations to translate complex science into meaningful communication, strengthen market positioning, and build engagement with the healthcare audiences that matter.",
};

export default function Home() {
  return (
    <>
      <div className={`cv-landing ${plex.variable} ${inter.variable}`}>
        <LandingShell>
          <SiteNav />
          <main id="main">
            <Hero />
            <TaglineBand />
            <About />
            <Practices />
            <Industries />
            <Difference />
            <Approach />
            <Insights />
            <Contact />
          </main>
        </LandingShell>
      </div>
      <Footer />
    </>
  );
}
