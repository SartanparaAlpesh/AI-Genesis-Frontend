"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2, AlertCircle, Calendar, Mail, Phone, Lock, Eye, EyeOff, Check } from "lucide-react";
import { useUser } from "../../context/UserContext";

export default function RegisterPage() {
  const router = useRouter();
  const { updateUserName } = useUser();
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
        fullName: "",
        dob: "",
        email: "",
        phone: "",
        otp: "",
        password: "",
        confirmPassword: "",
      });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [fullNameError, setFullNameError] = useState("");
  const [dobError, setDobError] = useState("");
  const [step1Loading, setStep1Loading] = useState(false);

  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [step2Loading, setStep2Loading] = useState(false);

  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [generalError, setGeneralError] = useState("");
  const [step3Loading, setStep3Loading] = useState(false);

  const [redirecting, setRedirecting] = useState(false);
  const [showSpinner, setShowSpinner] = useState(false);
  const [redirectError, setRedirectError] = useState("");

  const dobInputRef = useRef(null);

  const todayStr = new Date().toISOString().split("T")[0];

  const isFullNameValid = (name) => name.trim().length > 0;
  const isDobValid = (dob) => {
    if (!dob) return false;
    const parts = dob.split("-");
    if (parts.length !== 3) return false;
    const year = parseInt(parts[0], 10);
    if (isNaN(year) || year < 1900) return false;
    const date = new Date(dob);
    if (isNaN(date.getTime())) return false;
    return dob <= todayStr;
  };

  const isStep1Valid = isFullNameValid(formData.fullName) && isDobValid(formData.dob);

  const isEmailFormatValid = (email) => {
    const trimmed = email.trim();
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  };

  const isPhoneFormatValid = (phone) => {
    const digits = phone.replace(/\D/g, "");
    return digits.length === 10;
  };

  const isStep2Valid = isEmailFormatValid(formData.email) && isPhoneFormatValid(formData.phone);

  const passwordReqs = {
    minLength: formData.password.length >= 8,
    hasUpper: /[A-Z]/.test(formData.password),
    hasLower: /[a-z]/.test(formData.password),
    hasNumber: /\d/.test(formData.password),
  };

  const isPasswordValid = Object.values(passwordReqs).every(Boolean);
  const doPasswordsMatch = formData.password.length > 0 && formData.password === formData.confirmPassword;
  const isStep3Valid = isPasswordValid && doPasswordsMatch;

  const handleStep1Submit = (e) => {
    if (e) e.preventDefault();
    if (step1Loading) return;

    setFullNameError("");
    setDobError("");

    let hasError = false;
    const trimmedName = formData.fullName.trim();

    if (!trimmedName) {
      setFullNameError("Please enter your full name.");
      hasError = true;
    }

    if (!formData.dob || !isDobValid(formData.dob)) {
      setDobError("Please enter a valid date of birth.");
      hasError = true;
    }

    if (hasError) return;

    setStep1Loading(true);

    setTimeout(() => {
      setStep1Loading(false);
      setStep(2);
    }, 400);
  };

  const handleStep2Submit = (e) => {
    if (e) e.preventDefault();
    if (step2Loading) return;

    setEmailError("");
    setPhoneError("");

    let hasError = false;
    const trimmedEmail = formData.email.trim();
    const cleanPhone = formData.phone.replace(/\D/g, "");

    if (!trimmedEmail || !isEmailFormatValid(trimmedEmail)) {
      setEmailError("Please enter a valid email address.");
      hasError = true;
    }

    if (!cleanPhone || cleanPhone.length !== 10) {
      setPhoneError("Please enter a valid 10-digit phone number.");
      hasError = true;
    }

    if (hasError) return;

    setFormData((prev) => ({
      ...prev,
      email: trimmedEmail,
      phone: cleanPhone,
    }));

    setStep2Loading(true);

    setTimeout(() => {
      setStep2Loading(false);
      setStep(3);
    }, 400);
  };

  const handleStep3Submit = (e) => {
    if (e) e.preventDefault();
    if (step3Loading) return;

    setPasswordError("");
    setConfirmPasswordError("");
    setGeneralError("");

    let hasError = false;

    if (!isPasswordValid) {
      setPasswordError("Please satisfy all password requirements.");
      hasError = true;
    }

    if (!formData.confirmPassword) {
      setConfirmPasswordError("Please confirm your password.");
      hasError = true;
    } else if (!doPasswordsMatch) {
      setConfirmPasswordError("Passwords do not match.");
      hasError = true;
    }

    if (formData.email && formData.email.toLowerCase().includes("registered")) {
      setGeneralError("This email address is already registered.");
      hasError = true;
    }

    if (hasError) return;

    setStep3Loading(true);

    setTimeout(() => {
      try {
        if (formData.fullName) {
          updateUserName(formData.fullName.trim());
        }
        localStorage.setItem("ai_genesis_authenticated", "true");
        if (formData.email) {
          localStorage.setItem("ai_genesis_user_email", formData.email.trim());
        }
      } catch (err) {
        console.error("Session storage error:", err);
      }
      setStep3Loading(false);
      setStep(4);
    }, 800);
  };

  const handleGoToDashboard = async () => {
    if (redirecting) return;
    setRedirecting(true);
    setRedirectError("");

    if (formData.fullName) {
      updateUserName(formData.fullName.trim());
    }
    try {
      localStorage.setItem("ai_genesis_authenticated", "true");
      localStorage.setItem("ai_genesis_user_email", formData.email || "");
    } catch (e) {
      console.error("Session storage error:", e);
    }

    const spinnerTimer = setTimeout(() => {
      setShowSpinner(true);
    }, 300);

    try {
      router.prefetch("/dashboard");
      await new Promise((resolve) => setTimeout(resolve, 350));
      clearTimeout(spinnerTimer);
      router.push("/dashboard");
    } catch (err) {
      clearTimeout(spinnerTimer);
      setRedirecting(false);
      setShowSpinner(false);
      setRedirectError("Unable to navigate. Please try clicking 'Go to Dashboard' again.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "fullName" && fullNameError) setFullNameError("");
    if (name === "dob" && dobError) setDobError("");
    if (name === "email" && emailError) setEmailError("");
    if (name === "phone" && phoneError) setPhoneError("");
    if (name === "password" && passwordError) setPasswordError("");
    if (name === "confirmPassword" && confirmPasswordError) setConfirmPasswordError("");
    if (generalError) setGeneralError("");
  };

  return (
    <main className="min-h-screen bg-[#F6F4FF] flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-xl p-8">
        <div className="mb-8">
          {step > 1 && step < 4 && (
            <button
              onClick={() => setStep(step - 1)}
              className="mb-5 text-gray-600 font-medium hover:text-black cursor-pointer transition-colors duration-150"
            >
              ← Back
            </button>
          )}

          <h1 className="text-center text-[31px] font-bold text-gray-800">
            {step === 1 && "Let's get to know you"}
            {step === 2 && "How can we contact you?"}
            {step === 3 && "Create your account"}
            {step === 4 && "Account Created Successfully!"}
          </h1>

          <p className="mt-2 text-center text-gray-500">
            {step === 1 && "Enter your basic details to create your account."}
            {step === 2 && "Enter your email and phone number."}
            {step === 3 && "Set a strong password to secure your account."}
            {step === 4 && "Welcome to AI Genesis."}
          </p>
        </div>

        {step === 1 && (
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>

              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                disabled={step1Loading}
                placeholder="Enter your full name"
                className={`w-full h-14 rounded-xl border px-4 text-gray-900 placeholder:text-gray-400 outline-none transition-all duration-200 ${
                  fullNameError
                    ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                    : "border-gray-300 focus:border-violet-600 focus:ring-2 focus:ring-violet-200"
                }`}
              />
              {fullNameError && (
                <div className="mt-2 flex items-center gap-1.5 text-xs sm:text-sm text-red-500 font-medium animate-message-in">
                  <AlertCircle size={14} className="shrink-0 text-red-500" />
                  <span>{fullNameError}</span>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date of Birth
              </label>

              <div className="relative">
                <input
                  ref={dobInputRef}
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  onClick={(e) => {
                    try {
                      e.target.showPicker?.();
                    } catch (err) {}
                  }}
                  disabled={step1Loading}
                  min="1900-01-01"
                  max={todayStr}
                  className={`w-full h-14 rounded-xl border px-4 pr-10 outline-none transition-all duration-200 cursor-pointer ${
                    formData.dob ? "text-gray-900" : "text-gray-400"
                  } ${
                    dobError
                      ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                      : "border-gray-300 focus:border-violet-600 focus:ring-2 focus:ring-violet-200"
                  }`}
                />
                <Calendar
                  size={18}
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                />
              </div>
              {dobError && (
                <div className="mt-2 flex items-center gap-1.5 text-xs sm:text-sm text-red-500 font-medium animate-message-in">
                  <AlertCircle size={14} className="shrink-0 text-red-500" />
                  <span>{dobError}</span>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleStep1Submit}
              disabled={!isStep1Valid || step1Loading}
              className={`w-full h-12 rounded-xl text-white font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
                isStep1Valid && !step1Loading
                  ? "bg-gradient-to-r from-violet-600 to-purple-600 hover:opacity-95 hover:shadow-md hover:shadow-violet-500/20 active:scale-[0.99] cursor-pointer"
                  : "bg-gray-300 cursor-not-allowed pointer-events-none"
              }`}
            >
              {step1Loading ? (
                <>
                  <Loader2 size={18} className="animate-spin text-white" />
                  <span>Processing...</span>
                </>
              ) : (
                "Continue"
              )}
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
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
                  value={formData.email}
                  onChange={handleChange}
                  disabled={step2Loading}
                  placeholder="Enter your email"
                  className={`w-full h-14 rounded-xl border pl-10 pr-4 text-gray-900 placeholder:text-gray-400 outline-none transition-all duration-200 ${
                    emailError
                      ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                      : "border-gray-300 focus:border-violet-600 focus:ring-2 focus:ring-violet-200"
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
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number
              </label>

              <div
                className={`flex h-14 overflow-hidden rounded-xl border transition-all duration-200 ${
                  phoneError
                    ? "border-red-500 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-100"
                    : "border-gray-300 focus-within:border-violet-600 focus-within:ring-2 focus-within:ring-violet-200"
                }`}
              >
                <div className="flex items-center border-r border-gray-300 bg-gray-50 px-4 text-gray-700 font-medium shrink-0">
                  +91
                </div>

                <div className="relative flex-1 flex items-center">
                  <Phone
                    size={16}
                    className="pointer-events-none absolute left-3.5 text-gray-400"
                  />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={(e) => {
                      const cleanValue = e.target.value.replace(/\D/g, "").slice(0, 10);
                      setFormData((prev) => ({ ...prev, phone: cleanValue }));
                      if (phoneError) setPhoneError("");
                    }}
                    disabled={step2Loading}
                    placeholder="Enter your 10-digit number"
                    className="w-full h-full pl-10 pr-4 text-gray-900 placeholder:text-gray-400 outline-none bg-transparent"
                  />
                </div>
              </div>

              {phoneError && (
                <div className="mt-2 flex items-center gap-1.5 text-xs sm:text-sm text-red-500 font-medium animate-message-in">
                  <AlertCircle size={14} className="shrink-0 text-red-500" />
                  <span>{phoneError}</span>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleStep2Submit}
              disabled={!isStep2Valid || step2Loading}
              className={`w-full h-12 rounded-xl text-white font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
                isStep2Valid && !step2Loading
                  ? "bg-gradient-to-r from-violet-600 to-purple-600 hover:opacity-95 hover:shadow-md hover:shadow-violet-500/20 active:scale-[0.99] cursor-pointer"
                  : "bg-gray-300 cursor-not-allowed pointer-events-none"
              }`}
            >
              {step2Loading ? (
                <>
                  <Loader2 size={18} className="animate-spin text-white" />
                  <span>Processing...</span>
                </>
              ) : (
                "Continue"
              )}
            </button>
          </div>
        )}

        {step === 3 && (
          <form onSubmit={handleStep3Submit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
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
                  value={formData.password}
                  onChange={handleChange}
                  disabled={step3Loading}
                  placeholder="Enter a strong password"
                  className={`w-full h-14 rounded-xl border pl-10 pr-10 text-gray-900 placeholder:text-gray-400 outline-none transition-all duration-200 ${
                    passwordError
                      ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                      : "border-gray-300 focus:border-violet-600 focus:ring-2 focus:ring-violet-200"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={step3Loading}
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

              {/* Password Requirements Indicator */}
              <div className="mt-3 p-3 bg-gray-50 rounded-xl border border-gray-200/80 space-y-1.5 text-xs">
                <p className="font-medium text-gray-600 mb-1">Password must contain:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  <div className={`flex items-center gap-1.5 transition-colors ${passwordReqs.minLength ? "text-emerald-600 font-medium" : "text-gray-400"}`}>
                    <Check size={13} className={passwordReqs.minLength ? "text-emerald-500" : "text-gray-300"} />
                    <span>At least 8 characters</span>
                  </div>
                  <div className={`flex items-center gap-1.5 transition-colors ${passwordReqs.hasUpper ? "text-emerald-600 font-medium" : "text-gray-400"}`}>
                    <Check size={13} className={passwordReqs.hasUpper ? "text-emerald-500" : "text-gray-300"} />
                    <span>One uppercase letter</span>
                  </div>
                  <div className={`flex items-center gap-1.5 transition-colors ${passwordReqs.hasLower ? "text-emerald-600 font-medium" : "text-gray-400"}`}>
                    <Check size={13} className={passwordReqs.hasLower ? "text-emerald-500" : "text-gray-300"} />
                    <span>One lowercase letter</span>
                  </div>
                  <div className={`flex items-center gap-1.5 transition-colors ${passwordReqs.hasNumber ? "text-emerald-600 font-medium" : "text-gray-400"}`}>
                    <Check size={13} className={passwordReqs.hasNumber ? "text-emerald-500" : "text-gray-300"} />
                    <span>One number</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Confirm Password
              </label>

              <div className="relative">
                <Lock
                  size={16}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  disabled={step3Loading}
                  placeholder="Confirm your password"
                  className={`w-full h-14 rounded-xl border pl-10 pr-10 text-gray-900 placeholder:text-gray-400 outline-none transition-all duration-200 ${
                    confirmPasswordError || (formData.confirmPassword && !doPasswordsMatch)
                      ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                      : "border-gray-300 focus:border-violet-600 focus:ring-2 focus:ring-violet-200"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  disabled={step3Loading}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-150 cursor-pointer focus:outline-none disabled:cursor-not-allowed"
                  aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                >
                  {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>

              {(confirmPasswordError || (formData.confirmPassword && !doPasswordsMatch)) && (
                <div className="mt-2 flex items-center gap-1.5 text-xs sm:text-sm text-red-500 font-medium animate-message-in">
                  <AlertCircle size={14} className="shrink-0 text-red-500" />
                  <span>{confirmPasswordError || "Passwords do not match."}</span>
                </div>
              )}
            </div>

            {generalError && (
              <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm text-red-500 font-medium text-center animate-message-in">
                <AlertCircle size={14} className="shrink-0 text-red-500" />
                <span>{generalError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={!isStep3Valid || step3Loading}
              className={`w-full h-12 rounded-xl text-white font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
                isStep3Valid && !step3Loading
                  ? "bg-gradient-to-r from-violet-600 to-purple-600 hover:opacity-95 hover:shadow-md hover:shadow-violet-500/20 active:scale-[0.99] cursor-pointer"
                  : "bg-gray-300 cursor-not-allowed pointer-events-none"
              }`}
            >
              {step3Loading ? (
                <>
                  <Loader2 size={18} className="animate-spin text-white" />
                  <span>Creating account...</span>
                </>
              ) : (
                "Create Account"
              )}
            </button>
          </form>
        )}

        {step === 4 && (
          <div className="text-center space-y-6">
            <div className="text-6xl">🎉</div>

            <h2 className="text-3xl font-bold text-gray-800">
              Account Created Successfully!
            </h2>

            <p className="text-gray-500">
              Welcome to AI Genesis.
              <br />
              Your account has been created successfully.
            </p>

            <button
              onClick={handleGoToDashboard}
              disabled={redirecting}
              className={`w-full h-12 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white font-semibold hover:opacity-90 transition flex items-center justify-center gap-2 ${
                redirecting ? "opacity-80 cursor-wait" : "cursor-pointer"
              }`}
            >
              {showSpinner ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                  </svg>
                  <span>Redirecting...</span>
                </>
              ) : (
                "Go to Dashboard"
              )}
            </button>

            {redirectError && (
              <p className="mt-2 text-xs font-medium text-red-500 text-center animate-message-in">
                {redirectError}
              </p>
            )}
          </div>
        )}
      </div>
    </main>
  );
}