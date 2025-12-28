'use server';

import Avatar from './components/Avatar';
import Clouds from './components/Clouds';
import ContinueArrow from './components/ContinueArrow';
import GreetingsBalloon from './components/GreetingsBalloon';
import NavBar from './components/NavBar';

export default async function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center  bg-linear-to-b from-sky-200 to-emerald-100 font-sans">
      <NavBar />
      <Clouds />
      <main className="flex min-h-screen w-full max-w-6xl flex-col items-center justify-between sm:items-start">
        <div className="flex flex-col md:flex-row md:mt-16 md:gap-2 items-center w-full md:items-start px-6">
          <Avatar />
          <GreetingsBalloon />
        </div>
        <ContinueArrow />
      </main>
    </div>
  );
}
