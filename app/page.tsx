"use server";

import About from "./components/about/About";
import Avatar from "./components/Avatar";
import CloudsFar from "./components/CloudsFar";
import CloudsMid from "./components/CloudsMid";
import CloudsNear from "./components/CloudsNear";
import ContinueArrow from "./components/ContinueArrow";
import Footer from "./components/Footer";
import GreetingsBalloon from "./components/GreetingsBalloon";
import NavBar from "./components/NavBar";
import Portfolio from "./components/portfolio/Portfolio";

export default async function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center  bg-linear-to-b from-sky-200 to-emerald-100 font-sans">
      <NavBar />
      <CloudsFar />
      <CloudsMid />
      <CloudsNear />
      <section className="flex min-h-screen w-full max-w-6xl flex-col items-center justify-between sm:items-start z-50">
        <div className="flex flex-col md:flex-row md:mt-16 md:gap-2 items-center w-full md:items-start px-6">
          <Avatar />
          <GreetingsBalloon />
        </div>
        <ContinueArrow />
      </section>

      <section className="min-h-screen max-w-6xl px-4 py-6 sm:px-8 sm:py-12 bg-slate-50">
        <About />
      </section>

      <section className="min-h-screen max-w-6xl px-4 py-6 sm:px-8 sm:py-12 bg-slate-50">
        <Portfolio />
      </section>
      <Footer />
    </div>
  );
}
