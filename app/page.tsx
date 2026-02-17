"use server";

import About from "./components/about/About";
import CloudsFar from "./components/CloudsFar";
import CloudsMid from "./components/CloudsMid";
import CloudsNear from "./components/CloudsNear";
import Contact from "./components/Contact";
import ContinueArrow from "./components/ContinueArrow";
import Footer from "./components/Footer";
import MainMenu from "./components/MainMenu";
import Portfolio from "./components/portfolio/Portfolio";

export default async function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center  bg-linear-to-b from-sky-200 to-emerald-100 font-body">
      <CloudsFar />
      <CloudsMid />
      <CloudsNear />
      <section className="relative flex min-h-screen w-full max-w-6xl flex-col items-center sm:items-start z-50 font-title">
        <MainMenu />

        <ContinueArrow />
      </section>

      <section className="max-w-6xl px-4 py-6 sm:px-8 sm:py-12" id="profile">
        <About />
      </section>

      <section
        className="min-h-screen max-w-6xl px-4 pb-6 sm:px-8 sm:py-12"
        id="quest"
      >
        <Portfolio />
      </section>

      <section
        className="max-w-6xl px-4 pb-6 sm:px-8 sm:py-12 w-full"
        id="contact"
      >
        <Contact />
      </section>
      <Footer />
    </div>
  );
}
