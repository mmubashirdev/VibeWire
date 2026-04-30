import { Route, Routes } from "react-router-dom";
import { Login } from "../features/auth/pages/Login.tsx";
import { Signup } from "../features/auth/pages/Signup.tsx";
import { ResetPassword } from "../features/auth/pages/ResetPassword.tsx";
import { OTP_verification } from "../features/auth/pages/OTPVerification.tsx";
import { PasswordChange } from "../features/auth/pages/PasswordChange.tsx";
import { Dashboard } from "../features/dashboard/pages/Dashboard.tsx";
import { Profile } from "../features/profile/pages/Profile.tsx";
import Feed from "../features/dashboard/pages/feed/feed.tsx";
import "../index.css";

function App() {
  return (
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/feed" element={<Feed />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/ResetPassword" element={<ResetPassword />} />
          <Route path="/OTPVerification" element={<OTP_verification />} />
          <Route path="/PasswordChange" element={<PasswordChange />} />
        </Routes>
  );
}

export default App;
