import {
  SiOpenjdk,
  SiPython,
  SiSharp,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiDart,
  SiPostgresql,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiSpringboot,
  SiFlutter,
  SiFastapi,
  SiGit,
  SiGithub,
  SiIntellijidea,
  SiPostman,
  SiBruno,
  SiDocker,
  SiSupabase,
  SiRender,
  SiGooglecloud,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import styles from "./Technologies.module.css";

// Grouped list of the tools and technologies I use.
// Each item pairs a display name with its brand logo.
// Edit these arrays to add or remove items.
const groups = [
  {
    label: "Languages",
    items: [
      { name: "Java", Icon: SiOpenjdk },
      { name: "Python", Icon: SiPython },
      { name: "C#", Icon: SiSharp },
      { name: "HTML", Icon: SiHtml5 },
      { name: "CSS", Icon: SiCss },
      { name: "JavaScript", Icon: SiJavascript },
      { name: "Dart", Icon: SiDart },
      { name: "SQL", Icon: SiPostgresql },
    ],
  },
  {
    label: "Frontend",
    items: [
      { name: "React", Icon: SiReact },
      { name: "Next.js", Icon: SiNextdotjs },
      { name: "Tailwind CSS", Icon: SiTailwindcss },
    ],
  },
  {
    label: "Backend & Mobile",
    items: [
      { name: "Spring Boot", Icon: SiSpringboot },
      { name: "Flutter", Icon: SiFlutter },
      { name: "REST API", Icon: TbApi },
      { name: "FastAPI", Icon: SiFastapi },
    ],
  },
  {
    label: "Tools",
    items: [
      { name: "Git", Icon: SiGit },
      { name: "GitHub", Icon: SiGithub },
      { name: "VS Code", Icon: VscVscode },
      { name: "IntelliJ IDEA", Icon: SiIntellijidea },
      { name: "Postman", Icon: SiPostman },
      { name: "Bruno", Icon: SiBruno },
    ],
  },
  {
    label: "Version Control",
    items: [
      { name: "Git", Icon: SiGit },
      { name: "GitHub", Icon: SiGithub },
      { name: "Docker", Icon: SiDocker },
    ],
  },
  {
    label: "Server Deployment",
    items: [
      { name: "Supabase", Icon: SiSupabase },
      { name: "Render", Icon: SiRender },
      { name: "Google Cloud", Icon: SiGooglecloud },
    ],
  },
];

export default function Technologies() {
  return (
    <section id="tools" className={styles.technologies}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Tools &amp; Technologies</p>
        <h2 className={styles.title}>
          My <span className={styles.accent}>toolkit</span>
        </h2>
        <p className={styles.intro}>
          The languages, frameworks, and everyday tools I reach for when
          building web and mobile products.
        </p>

        <div className={styles.grid}>
          {groups.map((group, index) => (
            <article key={group.label} className={styles.card}>
              <div className={styles.cardHead}>
                <span className={styles.index} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className={styles.cardTitle}>{group.label}</h3>
              </div>

              <ul className={styles.list}>
                {group.items.map((item) => (
                  <li key={item.name} className={styles.item}>
                    <item.Icon className={styles.icon} aria-hidden="true" />
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
