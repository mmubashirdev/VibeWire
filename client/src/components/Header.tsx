import { Link, useNavigate } from "react-router-dom";
import styles from "./Header.module.css";

function Headers(){
    const navigate = useNavigate();
    const logout = () => {
      document.cookie = "accessToken=; max-age=0; path=/;";
      navigate("/login");
    };

  return (
    <header className={styles.header}>
      <div className={styles.brandWrap}>
        <Logo />
      </div>

      <nav>
        <ul className={styles.navList}>
          <li>
            <Link className={styles.navLink} to="/message">
              Message
            </Link>
          </li>
          <li>
            <Link className={styles.navLink} to="/profile">
              Profile
            </Link>
          </li>
          <li>
            <button className={styles.logoutBtn} type="button" onClick={logout}>Logout</button>
          </li>
        </ul>
      </nav>
    </header>
  );
}

function Logo() {
  return (
    <Link className={styles.logo} to="/dashboard">
      Scoiable
    </Link>
  );
}

export { Headers };