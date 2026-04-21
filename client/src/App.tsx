import "./App.css";
import { Routes, Route } from "react-router-dom";

// Pages Import
import { Login } from "./pages/login";
import { Signup } from "./pages/signup";

import { Dashboard } from "./pages/dashboard";
import { ResetPassword } from "./pages/ResetPassword";
import { OTP_verification } from "./pages/OTPVerification";
import { PasswordChange } from "./pages/PasswordChange";


import {Parent, Child} from "./pages/props.jsx"

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />}></Route>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/ResetPassword" element={<ResetPassword />} />
        <Route path="/OTPVerification" element={<OTP_verification />} />
        <Route path="/PasswordChange" element={<PasswordChange />} />
        <Route path="/props" element={<Parent/>} />
        <Route path="/props" element={<Child/>} />
      </Routes>
    </>
  );
}

export default App;
