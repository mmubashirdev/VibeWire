import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import styles from "./Form.module.css";

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("")
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:8000/signup", {
        headers: { "Content-Type": "application/json" },
        method: "POST",
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        console.log(data);
        navigate("/login");
      }

    } catch (err: unknown) {
      console.log(err);
      if (err instanceof Error) {
        setError(err.message);
      }
    }finally{
      setLoading(false)
    }
  };
  return (
    <>
      <h1>Signup Page</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="username">Username: </label>
        <input
          className={styles.input}
          type="text"
          id="username"
          name="username"
          placeholder="Enter username"
          onChange={handleChange}
        />
        <label htmlFor="email">Email: </label>
        <input
          className={styles.input}
          type="email"
          id="email"
          name="email"
          placeholder="Enter email"
          onChange={handleChange}
        />
        <label htmlFor="password">Password: </label>
        <input
          className={styles.input}
          type="password"
          id="password"
          name="password"
          placeholder="Enter password"
          onChange={handleChange}
        />
        <input
          className={styles.submit}
          type="submit"
          value="Submit"
          disabled={loading}
        />

        <div>{error}</div>
      </form>

      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </>
  );
}

export { Signup };
