import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../styles/Form.module.css";
import { login } from "../../../services/auth";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.email.trim() || !form.password.trim()) {
      setError("Credentials required");
      return;
    }


    try {
      const res = await login(form);
      if (!res?._id) {
        setError("Login Failed :(");
        return;
      }
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      setError("Server Error :(");
    }
  };

  return (
    <>
      <h1>Login Page</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email: </label>
        <input
          className={styles.input}
          type="email"
          id="email"
          name="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={handleChange}
        />
        <label htmlFor="password">Password: </label>
        <input
          className={styles.input}
          type="password"
          id="password"
          name="password"
          placeholder="Enter your password"
          value={form.password}
          onChange={handleChange}
        />
        <p>{error}</p>
        <input className={styles.submit} type="submit" value="Submit" />
      </form>

      <p>
        Don't have an account? <Link to="/signup">Signup</Link>
      </p>
      <p>
        <Link to="/ResetPassword">Forgot Password?</Link>
      </p>
    </>
  );
}

export { Login };
