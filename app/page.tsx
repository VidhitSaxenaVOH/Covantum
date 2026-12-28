import Header from './components/Header';
import HeroSection from './components/HeroSection';
import WhoWeAre from './components/home/WhoWeAre';
import Services from './components/home/Services';
import Industries from './components/home/Industries';
import WhyChooseUs from './components/home/WhyChooseUs';
import ClientMarquee from './components/ClientMarquee';
import Approach from './components/home/Approach';
import Insights from './components/home/Insights';
import ContactCTA from './components/home/ContactCTA';
import Footer from './components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main style={{ backgroundColor: '#ffffff', overflow: 'hidden' }}>
        <HeroSection />
        <WhoWeAre />
        <Services />
        <Industries />
        <WhyChooseUs />
        <ClientMarquee />
        <Approach />
        <Insights />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
