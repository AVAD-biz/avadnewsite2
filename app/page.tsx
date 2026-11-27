import { QuoteProvider } from "@/lib/quote-context";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Capabilities from "@/components/Capabilities";
import Process from "@/components/Process";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <QuoteProvider>
      <Header />
      <main id="top">
        <Hero />
        <About />
        <Capabilities />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </QuoteProvider>
  );
}
