import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import Talent from "@/components/Talent";
import Projects from "@/components/Projects";
import HowItWorks from "@/components/HowItWorks";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";

export default function Home() {
  return <>
    <RevealObserver />   <Header />
    <main id="top">
      <Hero />
      <Marquee />
      <Services />
      {/* <Talent /> */}
      <Projects />
      {/* <HowItWorks /> */}
      <WhyChooseUs />
      <Testimonials />
      <FAQ />
      {/* <CTA /> */}
      <Contact />
    </main>
    <Footer />
  </>;
}
