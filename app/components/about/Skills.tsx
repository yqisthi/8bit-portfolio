const skills = [
  { name: "Next.js", badge: "next-badge" },
  { name: "Golang", badge: "golang-badge" },
  { name: "React", badge: "react-badge" },
  { name: "PostgreSQL", badge: "postgre-badge" },
  { name: "Python", badge: "python-badge" },
  { name: "Odoo", badge: "odoo-badge" },
  { name: "Kotlin", badge: "kotlin-badge" },
  { name: "Docker", badge: "docker-badge" },
  { name: "Linux", badge: "linux-badge" },
];

export default function Skills() {
  return (
    <section className="skill-section" aria-labelledby="skills-title">
      <h3 className="subsection-heading" id="skills-title">
        Skills
      </h3>
      <ul className="skill-badges">
        {skills.map(({ name, badge }) => (
          <li key={name} className={`nes-custom-badge ${badge}`}>
            {name}
          </li>
        ))}
      </ul>
    </section>
  );
}
