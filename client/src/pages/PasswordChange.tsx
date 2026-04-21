  import { useState } from "react";
  import { useLocation } from "react-router-dom";
  import { useNavigate } from "react-router-dom";

 
  
  function PasswordChange() {
    const location = useLocation();
    const navigate = useNavigate();
    const email = location.state?.email;
    const [pass_ConfirmPass, setPassword] = useState({
      newPassword:"",
      confirmPassword:"",
    });
    const [error, setError] = useState("");
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const {name,value} = e.target;
      setPassword((prev)=>({
        ...prev,
        [name]:value
      }))
    };
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      if (!email) {
        setError("Email missing. Please start reset flow again.");
        return;
      }

      if (pass_ConfirmPass.newPassword !== pass_ConfirmPass.confirmPassword) {
        setError("Password did not matched");
        return;
      }

      try {
        const res = await fetch("http://localhost:8000/change-password", {
          headers: { "Content-Type": "application/json" },
          method: "POST",
          body: JSON.stringify({
            email,
            newPassword: pass_ConfirmPass.newPassword,
          }),
        });
        const data = await res.json();
        if (res.ok) {
          navigate("/login");
          console.log(data)
          return;
        }
        setError(data.message);
      } catch (err) {
        console.log(err);
        setError("Request failed. Try again.");
      }
    };
    return (
      <>
        <h1>Change password</h1>
        <p>Enter a new passoword for your account </p>
        <form onSubmit={handleSubmit}>
          <label htmlFor="newPassword">Password: </label>
          <input
            type="password"
            name="newPassword"
            id="newPassword"
            placeholder="Enter a new password"
            onChange={handleChange}
          />
          <label htmlFor="confirmPass">Confirm Password: </label>
          <input
            type="password"
            name="confirmPassword"
            id="confirmPass"
            placeholder="Retype password"
            onChange={handleChange}
          />
          <input type="submit" value="submit" />
          <p>{error}</p>
        </form>
      </>
    );
  }

  export { PasswordChange };
