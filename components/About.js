import styles from "./About.module.css";

export default function About() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Next.js",
    "TypeScript",
    "Flutter",
    "Spring Boot",
    "Node.js",
    "SQL",
    "Git",
    "Tailwind",
  ];

  return (
    <section id="about" className={styles.about}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>About me</p>
        <h2 className={styles.title}>
          Building software,{" "}
          <span className={styles.accent}>one step at a time</span>
        </h2>

        <div className={styles.content}>
          <p className={styles.text}>
            I&apos;m a Computer Science &amp; Engineering student who loves
            turning ideas into working products. I enjoy the full journey — from
            sketching a UI to wiring up a backend — and I&apos;m currently
            focused on becoming a well-rounded full-stack developer across web
            and mobile.
          </p>
          <p className={styles.text}>
            These days I build with React and Next.js on the front end and
            Spring Boot on the back, and I&apos;m always learning something new.
            When I&apos;m not coding, I&apos;m probably exploring a new tool or
            contributing to a side project.
          </p>
        </div>

        <div className={styles.skills}>
          <h3 className={styles.skillsTitle}>Skills</h3>
          <ul className={styles.skillList}>
            {skills.map((skill) => (
              <li key={skill} className={styles.skill}>
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
