import Experience from "./Experience";
import Skills from "./Skills";

export default function About() {
  return (
    <div className="nes-container is-rounded bg-slate-50">
      <div className="flex items-center w-full justify-center gap-2">
        <div className=" text-xl sm:text-3xl text-center font-title title-blue">
          My Journey
        </div>
      </div>

      <p className="text-xl font-semibold mt-4">
        I'm Yusuf, a full-stack developer who enjoys turning ideas into reliable
        software. I mainly work with JavaScript and Golang, focusing on clean
        architecture and long-term maintainability. I enjoy learning,
        experimenting, and constantly improving.
      </p>
      <Skills />
      <Experience />
    </div>
  );
}
