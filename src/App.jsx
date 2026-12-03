import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Mastery from './components/Mastery/Mastery';
import Services from './components/Services/Services';
import Insights from './components/Insights/Insights';
import Conversions from './components/Conversions/Conversions';
import Expertise from './components/Expertise/Expertise';
import PeaceOfMind from './components/PeaceOfMind/PeaceOfMind';
import Testimonials from './components/Testimonials/Testimonials';
import Faq from './components/Faq/Faq';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <>
      {/* Lets keyboard users jump past the header straight to the content */}
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <Header />

      <main id="main">
        <Hero />
        <Mastery />
        <Services />
        <Insights />
        <Conversions />
        <Expertise />
        <div className="glow-band">
          <PeaceOfMind />
          <Testimonials />
        </div>
        <Faq />
        <div className="glow-band">
          <Contact />
        </div>
      </main>

      <Footer />
    </>
  );
}

export default App;
