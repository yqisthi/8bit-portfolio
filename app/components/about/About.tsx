import Experience from "./Experience";
import Skills from "./Skills";

export default function About() {
  return (
    <div className="section-card">
      <h2 className="section-title title-blue">My journey</h2>

      <p className="about-copy__lead">
        I&apos;m Yusuf, a software engineer based in Indonesia. My journey so far
        has taken me from building banking apps with Go and Next.js to helping
        Cloudwise clients monitor their systems.
      </p>

      <Skills />
      <Experience />
    </div>
  );
}
