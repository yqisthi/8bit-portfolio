import Experience from "./Experience";
import Skills from "./Skills";

export default function About() {
  return (
    <div className="section-card">
      <h2 className="section-title title-blue">My journey</h2>

      <p className="about-copy__lead">
        I&apos;m Yusuf, a full-stack developer who enjoys turning ideas into
        reliable software. I mainly work with JavaScript and Golang, focusing on
        clean architecture, thoughtful interfaces, and systems that stay useful
        after launch.
      </p>

      <Skills />
      <Experience />
    </div>
  );
}
