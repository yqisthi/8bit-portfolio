import About from "./components/about/About";
import Contact from "./components/Contact";
import ContinueArrow from "./components/ContinueArrow";
import Footer from "./components/Footer";
import MainMenu from "./components/MainMenu";
import Portfolio from "./components/portfolio/Portfolio";
import Sky from "./components/Sky";
import ThemeToggle from "./components/ThemeToggle";

export default function Home() {
  return (
    <div className="site-shell font-body">
      <main className="relative z-40 w-full overflow-hidden">
        <section
          aria-labelledby="hero-title"
          className="hero-shell relative w-full flex-col items-center font-title"
        >
          <Sky />
          <ThemeToggle />
          <MainMenu />
          <ContinueArrow />
        </section>

        <div className="content-shell">
          <section className="content-section" id="profile">
            <About />
          </section>

          <section className="content-section" id="quest">
            <Portfolio />
          </section>

          <section className="content-section" id="contact">
            <Contact />
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
