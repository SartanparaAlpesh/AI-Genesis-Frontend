"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, Loader2, AlertCircle } from "lucide-react";

import Link from "next/link";

import Card from "../../component/ui/Card";
import Button from "../../component/ui/Button";

export default function LoginPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [generalError, setGeneralError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "email" && emailError) setEmailError("");
    if (name === "password" && passwordError) setPasswordError("");
    if (generalError) setGeneralError("");
  };

  const isEmailValid = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleLogin = (e) => {
    if (e) e.preventDefault();
    if (loading) return;

    setEmailError("");
    setPasswordError("");
    setGeneralError("");

    let hasError = false;

    if (!formData.email.trim()) {
      setEmailError("Please enter your email address.");
      hasError = true;
    } else if (!isEmailValid(formData.email)) {
      setEmailError("Please enter a valid email address.");
      hasError = true;
    }

    if (!formData.password) {
      setPasswordError("Please enter your password.");
      hasError = true;
    } else if (formData.password.length < 4) {
      setPasswordError("Invalid email or password.");
      hasError = true;
    }

    if (hasError) return;

    setLoading(true);

    setTimeout(() => {
      try {
        localStorage.setItem("ai_genesis_authenticated", "true");
        if (formData.email) {
          localStorage.setItem("ai_genesis_user_email", formData.email);
        }
      } catch (e) {
        console.error("Session storage error:", e);
      }
      setLoading(false);
      window.location.href = "/dashboard";
    }, 1500);
  };

  return (
   <main className="min-h-screen bg-[#EDEAF6] flex items-center justify-center px-4">
      <Card>
        <h1 className="text-2xl sm:text-3xl font-bold text-center text-gray-800">
          Welcome Back 
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          Login to your Genesis AI account
        </p>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Email
            </label>

            <div className="relative">
              <Mail
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                disabled={loading}
                className={`w-full rounded-xl border pl-10 pr-4 py-3 text-gray-800 placeholder:text-gray-400 outline-none transition-all duration-200 disabled:bg-gray-100 disabled:cursor-not-allowed ${
                  emailError
                    ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                    : "border-gray-300 focus:border-violet-500 focus:ring-2 focus:ring-violet-200"
                }`}
              />
            </div>

            {emailError && (
              <div className="mt-2 flex items-center gap-1.5 text-xs sm:text-sm text-red-500 font-medium animate-message-in">
                <AlertCircle size={14} className="shrink-0 text-red-500" />
                <span>{emailError}</span>
              </div>
            )}
          </div>

          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Password
            </label>

            <div className="relative">
              <Lock
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                disabled={loading}
                className={`w-full rounded-xl border pl-10 pr-10 py-3 text-gray-800 placeholder:text-gray-400 outline-none transition-all duration-200 disabled:bg-gray-100 disabled:cursor-not-allowed ${
                  passwordError
                    ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                    : "border-gray-300 focus:border-violet-500 focus:ring-2 focus:ring-violet-200"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                disabled={loading}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-150 cursor-pointer focus:outline-none disabled:cursor-not-allowed"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            {passwordError && (
              <div className="mt-2 flex items-center gap-1.5 text-xs sm:text-sm text-red-500 font-medium animate-message-in">
                <AlertCircle size={14} className="shrink-0 text-red-500" />
                <span>{passwordError}</span>
              </div>
            )}

            <div className="flex justify-end mt-2">
              <Link
                href="/forgot-password"
                className="text-sm text-blue-600 hover:underline"
              >
                Forgot Password?
              </Link>
            </div>
          </div>

          {generalError && (
            <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm text-red-500 font-medium text-center animate-message-in">
              <AlertCircle size={14} className="shrink-0 text-red-500" />
              <span>{generalError}</span>
            </div>
          )}

          <Button
            type="submit"
            disabled={loading}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 size={18} className="animate-spin text-white" />
                <span>Logging in...</span>
              </span>
            ) : (
              "Login"
            )}
          </Button>

          <p className="text-center text-gray-600">
            Don't have an account?{" "}
            <Link
              href="/register"
              className="text-violet-600 font-semibold hover:text-violet-700 hover:underline transition-colors duration-150"
            >
              Register
            </Link>
          </p>
        </form>
      </Card>
    </main>
  );
}