"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, ArrowLeft, CheckCircle2, Loader2 } from "lucide-react";

import Card from "../../component/ui/Card";
import Button from "../../component/ui/Button";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const isEmailValid = (val) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loading || isSuccess) return;

    setError("");

    if (!email.trim()) {
      setError("Please enter your email.");
      return;
    }

    if (!isEmailValid(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Mock unregistered email check
    if (email.toLowerCase().includes("notfound") || email.toLowerCase().includes("unknown")) {
      setError("This email address is not registered.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-[#EDEAF6] flex items-center justify-center px-4">
      <Card>
        <div className="text-center mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
            Forgot Password
          </h1>

          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            Enter your registered email address to receive a password reset link.
          </p>
        </div>

        {isSuccess ? (
          <div className="space-y-6">
            <div className="p-5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-center animate-message-in">
              <div className="flex justify-center mb-3">
                <div className="h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center">
                  <CheckCircle2 size={28} className="text-emerald-600" />
                </div>
              </div>
              <h2 className="text-base font-bold text-emerald-900 mb-1">
                Reset Link Sent!
              </h2>
              <p className="text-xs sm:text-sm text-emerald-700 leading-relaxed">
                Password reset link has been sent to your email:
              </p>
              <p className="text-xs font-semibold text-emerald-900 mt-1 break-all">
                {email}
              </p>
              <p className="text-xs text-emerald-600 mt-3">
                Check your inbox and follow the instructions to reset your password.
              </p>
            </div>

            <Link href="/login" className="block w-full">
              <Button>Back to Login</Button>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={16}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError("");
                  }}
                  disabled={loading}
                  className={`w-full rounded-xl border pl-10 pr-4 py-3 text-gray-800 placeholder:text-gray-400 outline-none transition-all duration-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-200 disabled:bg-gray-100 disabled:cursor-not-allowed ${
                    error ? "border-red-500" : "border-gray-300"
                  }`}
                />
              </div>

              {error && (
                <p className="mt-2 text-sm text-red-500 font-medium animate-message-in">
                  {error}
                </p>
              )}
            </div>

            <Button type="submit" disabled={loading}>
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 size={18} className="animate-spin text-white" />
                  <span>Sending Reset Link...</span>
                </span>
              ) : (
                "Send Reset Link"
              )}
            </Button>

            <div className="text-center pt-2">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 text-sm font-medium text-violet-600 hover:text-violet-700 hover:underline transition-colors"
              >
                <ArrowLeft size={16} />
                Back to Login
              </Link>
            </div>
          </form>
        )}
      </Card>
    </main>
  );
}