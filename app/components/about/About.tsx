import Experience from "./Experience";
import Skills from "./Skills";

export default function About() {
  return (
    <div className="nes-container is-rounded ">
      <h2 className="font-extrabold text-xl text-center">My Journey</h2>
      <p className="text-sm sm:text-base">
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
