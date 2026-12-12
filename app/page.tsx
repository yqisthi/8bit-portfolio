import About from "./components/about/About";
import CloudsFar from "./components/CloudsFar";
import CloudsMid from "./components/CloudsMid";
import CloudsNear from "./components/CloudsNear";
import Contact from "./components/Contact";
import ContinueArrow from "./components/ContinueArrow";
import Footer from "./components/Footer";
import MainMenu from "./components/MainMenu";
import Portfolio from "./components/portfolio/Portfolio";

export default function Home() {
  return (
    <div className="site-shell font-body">
      <div className="world-background" aria-hidden="true">
        <CloudsFar />
        <CloudsMid />
        <CloudsNear />
      </div>

      <main className="relative z-40 w-full overflow-hidden">
        <section
          aria-labelledby="hero-title"
          className="hero-shell relative w-full flex-col items-center font-title"
        >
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
