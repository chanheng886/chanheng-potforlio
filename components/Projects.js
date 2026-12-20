import Image from "next/image";
import styles from "./Projects.module.css";

export default function Projects() {
  const projects = [
    {
      title: "Project One",
      description:
        "A short description of your project. What it does and what you learned building it.",
      image: "/window.svg",
      tech: ["React", "Next.js", "CSS"],
      live: "#",
      github: "#",
    },
    {
      title: "Project Two",
      description:
        "A short description of your project. Replace this with something real you built.",
      image: "/globe.svg",
      tech: ["Flutter", "Dart"],
      live: "#",
      github: "#",
    },
    {
      title: "Project Three",
      description:
        "A short description of your project. Add a real demo or GitHub link when ready.",
      image: "/file.svg",
      tech: ["Spring Boot", "SQL"],
      live: "#",
      github: "#",
    },
  ];

  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Projects</p>
        <h2 className={styles.title}>
          Things I&apos;ve <span className={styles.accent}>built</span>
        </h2>

        <div className={styles.grid}>
          {projects.map((project) => (
            <article key={project.title} className={styles.card}>
              <div className={styles.imageWrap}>
                <Image
                  src={project.image}
                  alt={project.title}
                  width={800}
                  height={500}
                  className={styles.image}
                />
              </div>

              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{project.title}</h3>
                <p className={styles.cardText}>{project.description}</p>

                <ul className={styles.tags}>
                  {project.tech.map((tag) => (
                    <li key={tag} className={styles.tag}>
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className={styles.links}>
                  <a
                    className={styles.link}
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live
                  </a>
                  <a
                    className={styles.link}
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
