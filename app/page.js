import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Projeto Ninja</h1>
      <p className={styles.description}>Este é o início de tudo.</p>
    </main>
  );
}
