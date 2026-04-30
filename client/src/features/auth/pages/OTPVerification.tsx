import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import "../styles/Form.module.css";

function OTP_verification() {
  const location = useLocation();
  const navigate = useNavigate();
  const [OTP, setOTP] = useState("");
  const [error, setError] = useState("");
  const email = location.state?.email;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setOTP(value);
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:3000/otp-verify", {
        headers: { "Content-Type": "application/json" },
        method: "POST",
        body: JSON.stringify({ email, OTP }),
      });
      if (res.ok) {
        navigate("/PasswordChange", { state: { email } });
        return;
      }
      return;
    } catch (err) {
      console.log(err);
      setError("Request failed. Try again.");
    }
  };

  return (
    <>
      <h1>Enter OTP</h1>
      <p>Enter the OTP send to your email</p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="email">OTP: </label>
        <input
          type="number"
          name="OTP"
          id="OTP"
          placeholder="Enter your OTP"
          onChange={handleChange}
        />
        <p>{error}</p>
        <input type="submit" value="submit" />
      </form>
    </>
  );
}

export { OTP_verification };
