import styles from "../styles/Profile.module.css";
import duck  from "../../../assets/duck.jpg";

export function Profile() {
  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <img
          className={styles.avatar}
          src={duck}
          alt="Profile avatar"
        />
        <h1 className={styles.name}>Muhammad Mubashir</h1>
        <p className={styles.role}>Frontend Developer</p>
        <p className={styles.bio}>
          Passionate about building clean user interfaces and useful web
          experiences.
        </p>

        <div className={styles.infoList}>
          <p>
            <strong>Email:</strong> mubashir@example.com
          </p>
          <p>
            <strong>Location:</strong> Lahore, Pakistan
          </p>
        </div>
      </section>
    </main>
  );
}
