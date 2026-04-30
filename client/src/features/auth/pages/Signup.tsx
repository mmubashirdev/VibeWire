import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { signup } from "../../../services/auth";
import axios from "axios";

const signupSchema = z
  .object({
    username: z
      .string()
      .min(3, "Username must be at least 3 characters")
      .regex(/^[a-zA-Z0-9_]{3,16}$/, "Invalid username format"),
    email: z.string().email("Invalid email address"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
        "Password must include uppercase, lowercase, number, and special character",
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type SignupFormData = z.infer<typeof signupSchema>;

function Signup() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  });

  console.log(errors);

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState({
    password: false,
    confirmPassword: false
  })
  const [error, setError] = useState("");

  const onSubmit = async (data: SignupFormData) => {
    setLoading(true);
    setError("");

    try {
      await signup(data);
      navigate("/login");
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message || "Signup failed");
      } else {
        setError("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h1 className="text-3xl font-bold mb-6">Signup</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="max-w-md space-y-4">
        <div>
          <label className="block mb-1" htmlFor="username">
            Username
          </label>
          <input
            id="username"
            type="text"
            placeholder="Username"
            className={`w-full border px-3 py-2 rounded ${errors.username ? "border-red-500" : "border-gray-300"}`}
            {...register("username")}
          />
          {errors.username && (
            <p className="text-red-500 text-sm mt-1">
              {errors.username.message}
            </p>
          )}
        </div>

        <div>
          <label className="block mb-1" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="Email"
            className={`w-full border px-3 py-2 rounded ${errors.email ? "border-red-500" : "border-gray-300"}`}
            {...register("email")}
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="block mb-1" htmlFor="password">
            Password
          </label>
          <div className="relative" >
          <input
            id="password"
            type={showPassword.password ? "text" : "password"}
            placeholder="Password"
            className={`w-full border px-3 py-2 rounded ${errors.password ? "border-red-500" : "border-gray-300"}`}
            {...register("password")}
          />

          <button type="button" className="absolute inset-y-0 right-0 pr-3 flex items-center" onClick={()=>setShowPassword((prev)=>({
            ...prev,
            password:!prev.password
          }))}>
            {showPassword.password ? <FaEyeSlash /> : <FaEye />}
          </button>
          </div>
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        <div>
          <label className="block mb-1" htmlFor="confirmPassword">
            Confirm Password
          </label>

          <div className="relative">
          <input
            id="confirmPassword"
            type={showPassword.confirmPassword ? "text" : "password"}
            placeholder="Confirm Password"
            className={`w-full border px-3 py-2 rounded ${errors.confirmPassword ? "border-red-500" : "border-gray-300"}`}
            {...register("confirmPassword")}
          />
          <button type="button" className="absolute inset-y-0 right-0 pr-3 flex items-center" onClick={()=>setShowPassword((prev)=>({
            ...prev,
            confirmPassword:!prev.confirmPassword
          }))}>
            {showPassword.confirmPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
          </div>
          {errors.confirmPassword && (
            <p className="text-red-500 text-sm mt-1">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 disabled:opacity-50"
        >
          {loading ? "Submitting..." : "Signup"}
        </button>
      </form>

      {error && (
        <p className="text-red-500 text-sm text-center mt-3">{error}</p>
      )}

      <p className="text-center mt-4">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </>
  );
}

export { Signup };
