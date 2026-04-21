import { useState } from "react"; 
import { useNavigate } from "react-router-dom";
 function ResetPassword() {
    const navigate = useNavigate();
  const [email, setEmail] = useState({
      email:""});
    const [error, setError] = useState("")
   
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setEmail({email: e.target.value});
      setError("");
    };
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
       if (!email) {
         setError("Email is required");
         return;
       }
      try {
        const res = await fetch("http://localhost:8000/forget-password", {
          headers: { "Content-Type": "application/json" },
          method: "POST",
          body: JSON.stringify(email),
        });
        if (res.ok) {
          navigate("/OTPVerification",{
            state:{email: email.email} 
          });
        }
      } catch (err) {
        console.log(err);
      }
    };
    return (
      <>
        <h1>Reset your password</h1>
        <p>Enter the email associated with your account </p>
        <form onSubmit={handleSubmit}>
          <label htmlFor="email">Email: </label>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="Enter your email"
            onChange={handleChange}
          />
          <p>{error}</p>
          <input type="submit" value="submit" />
        </form>
      </>
    );
  }

  export {ResetPassword}