import { LanguageProvider } from "./context/Language";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Offer } from "./components/Offer";
import { Gravity } from "./components/Gravity";
import { Included } from "./components/Included";
import { Process } from "./components/Process";
import { Compare } from "./components/Compare";
import { About } from "./components/About";
import { Pricing } from "./components/Pricing";
import { FAQ } from "./components/FAQ";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Cinematic } from "./components/Cinematic";

function Site() {
  return (
    <div className="relative min-h-screen bg-black text-white">
      <a
        href="#angebot"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-black"
      >
        Skip
      </a>
      <div className="grain-overlay" />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Offer />
        <Gravity />
        <Included />
        <Process />
        <Compare />
        <Cinematic />
        <About />
        <Pricing />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Site />
    </LanguageProvider>
  );
}
