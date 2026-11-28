import { useEffect } from "react";
import LanguageModal from "./components/LanguageModal";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import DesignReview from "./components/DesignReview";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";

export function Storefront() {
  const { hasEntered } = useLanguage();

  useEffect(() => {
    if (
      window.location.protocol === "http:" ||
      window.location.protocol === "https:"
    ) {
      return;
    }
    const followSection = (event) => {
      const link = event.target.closest("a[href^='#']");
      if (!link) return;
      const section = document.getElementById(
        link.getAttribute("href").slice(1),
      );
      if (section) {
        event.preventDefault();
        section.scrollIntoView();
      }
    };
    document.addEventListener("click", followSection);
    return () => document.removeEventListener("click", followSection);
  }, []);

  // Show the Welcome & Language Entry screen first before rendering the main homepage
  if (!hasEntered) {
    return <LanguageModal />;
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Langsung ke konten
      </a>
      <LanguageModal />
      <Navbar />
      <main id="main">
        <Hero />
        <Services />
        <WhyChooseUs />
        <Process />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      {window.location.pathname.replace(/\/$/, "") === "/design" ||
      window.location.pathname.endsWith("sipa-design-review.html") ? (
        <DesignReview />
      ) : (
        <Storefront />
      )}
    </LanguageProvider>
  );
}
