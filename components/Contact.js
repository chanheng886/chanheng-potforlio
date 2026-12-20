import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      {/* id="contact" lets the navbar "Contact" link scroll here */}
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Contact</p>
        {/* Small uppercase section label */}

        <h2 className={styles.title}>
          Let&apos;s <span className={styles.accent}>connect</span>
        </h2>
        {/* Main section heading; &apos; is just an apostrophe in JSX */}

        <p className={styles.text}>
          Want to work together or just say hi? Feel free to reach out.
        </p>
        {/* Short supporting text */}

        <a className={styles.emailLink} href="mailto:your.email@example.com">
          chanheng059@gmail.com
        </a>
        {/* Big email link. "mailto:" opens the user's email app */}

        <div className={styles.links}>
          {/* Other contact links */}
          <a
            className={styles.link}
            href="https://github.com/chanheng886"
            target="_blank"
            rel="noreferrer"
          >
            <span className={styles.label}>GitHub</span>
            <span className={styles.value}>github.com/chanheng886</span>
          </a>
          {/* target="_blank" opens in a new tab; rel="noreferrer" is a safe default */}

          <a
            className={styles.link}
            href="https://www.linkedin.com/in/your-username"
            target="_blank"
            rel="noreferrer"
          >
            <span className={styles.label}>LinkedIn</span>
            <span className={styles.value}>linkedin.com/in/your-username</span>
          </a>

          <a
            className={styles.link}
            href="https://t.me/ChunChenheng"
            target="_blank"
            rel="noreferrer"
          >
            <span className={styles.label}>Telegram</span>
            <span className={styles.value}>@ChunChenheng</span>
          </a>
        </div>
      </div>
    </section>
  );
}
