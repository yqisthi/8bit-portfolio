'use server';

import Avatar from './components/Avatar';
import GreetingsBalloon from './components/GreetingsBalloon';

export default async function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center  bg-zinc-50 font-sans">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 sm:items-start">
        <div className="flex w-full ">
          <Avatar />
          <GreetingsBalloon />
        </div>
      </main>
    </div>
  );
}
