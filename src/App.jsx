import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';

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
      </main>
    </>
  );
}

export default App;
