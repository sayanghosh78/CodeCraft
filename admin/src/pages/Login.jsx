import {
  AtSign,
  Eye,
  EyeOff,
  LockKeyhole,
  UserRoundShield,
} from "lucide-react";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginAdmin } from "../services/authService";

const Login = () => {
  const navigate = useNavigate()

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState({
    email: "",
    password: "",
    general: "",
  });

  // Form validation
  const validateForm = () => {
    const newErrors = {
      email: "",
      password: "",
      general: "",
    };

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);

    return !newErrors.email && !newErrors.password;
  };

  // Handle login
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      setLoading(true);

      const { data } = await loginAdmin({
        email: email.trim(),
        password,
      });

      console.log(data);

      // Login successful
      alert("Login successful");

      if(data.success){
        navigate("/admin/dashboard", {replace: true})
      }

    } catch (error) {
      if (error.response) {
        // Backend error
        setErrors((prev) => ({
          ...prev,
          general:
            error.response.data?.message ||
            "Something went wrong. Please try again.",
        }));
      } else if (error.request) {
        // Server not responding
        setErrors((prev) => ({
          ...prev,
          general: "Unable to connect to server. Please try again.",
        }));
      } else {
        setErrors((prev) => ({
          ...prev,
          general: "Something went wrong. Please try again.",
        }));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen w-full flex items-center justify-center">
      <div className="max-w-xs w-full">

        {/* Card Header */}
        <div className="mb-5">
          <span>
            <UserRoundShield width={35} height={35} />
          </span>

          <h1 className="capitalize text-2xl font-bold">
            Admin sign in
          </h1>

          <h4 className="text-sm text-gray-500">
            Manage your courses, students and orders.
          </h4>
        </div>

        {/* Admin Login Form */}
        <form
          noValidate
          className="flex flex-col gap-5"
          onSubmit={handleLogin}
        >

          {/* Email Input */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium mb-1.5"
            >
              Email
            </label>

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <AtSign width={18} height={18} />
              </div>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="admin@email.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);

                  setErrors((prev) => ({
                    ...prev,
                    email: "",
                    general: "",
                  }));
                }}
                className={`w-full text-sm rounded-2xl pl-10 pr-3.5 py-3 outline-none border transition-all
                  ${
                    errors.email
                      ? "border-red-500 focus:ring-red-200"
                      : "border-slate-800 focus:ring"
                  }`}
              />
            </div>

            {errors.email && (
              <p className="text-red-500 text-xs mt-1.5">
                {errors.email}
              </p>
            )}
          </div>

          {/* Password Input */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="password"
                className="block text-sm font-medium"
              >
                Password
              </label>

              <span className="text-indigo-600 text-sm font-bold hover:text-indigo-800 transition-colors cursor-pointer">
                Forgot Password?
              </span>
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <LockKeyhole width={18} height={18} />
              </div>

              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);

                  setErrors((prev) => ({
                    ...prev,
                    password: "",
                    general: "",
                  }));
                }}
                className={`w-full text-sm rounded-2xl pl-10 pr-10 py-3 outline-none border transition-all
                  ${
                    errors.password
                      ? "border-red-500 focus:ring-red-200"
                      : "border-slate-800 focus:ring"
                  }`}
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-900 hover:text-slate-600 transition-colors"
              >
                {showPassword ? (
                  <EyeOff width={18} height={18} />
                ) : (
                  <Eye width={18} height={18} />
                )}
              </button>
            </div>

            {errors.password && (
              <p className="text-red-500 text-xs mt-1.5">
                {errors.password}
              </p>
            )}
          </div>

          {/* Backend Error */}
          {errors.general && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">
              {errors.general}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gray-800 text-white py-3 rounded-full mt-3.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        {/* Back to Website */}
        <div className="flex items-center justify-center mt-3.5">
          <Link
            to="/"
            className="text-sm text-gray-400 hover:text-gray-500 hover:underline transition-colors"
          >
            Back to website
          </Link>
        </div>

      </div>
    </main>
  );
};

export default Login;