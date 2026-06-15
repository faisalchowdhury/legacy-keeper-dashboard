import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import Logo from "../../assets/logo.svg";

export const ForgotPassword: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setEmailError("Email is Required");
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError("Please enter a valid email");
    } else {
      setEmailError("");
      navigate("/verify-otp", { state: { email } });
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-stretch font-sans">
      {/* Left Column: Branding / Logo */}
      <div className="flex-1 flex items-center justify-center p-8 select-none">
        <div className="text-center max-w-[320px]">
          <img
            src={Logo}
            alt="Legacy Keeper Logo"
            className="w-full h-auto object-contain"
          />
        </div>
      </div>

      {/* Vertical Divider */}
      <div className="hidden md:block w-[1px] bg-gray-400 my-24"></div>

      {/* Right Column: Form Fields */}
      <div className="flex-1 flex items-center justify-center p-8 md:p-12">
        <div className="w-full max-w-[450px]">
          <h2 className="text-4xl font-semibold text-[#00aaff] mb-1">Login</h2>
          <p className="text-xl font-medium text-gray-800 mb-1">
            Forget password
          </p>
          <p className="text-gray-400 text-md mb-6 font-light">
            Enter your email address to get a verification code.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-md font-semibold text-gray-600 mb-1">
                Enter your email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError("");
                }}
                className="w-full px-3 py-2 text-md text-gray-400 border border-sky-200 rounded-md focus:outline-none focus:border-sky-400"
                placeholder="your@email.com"
              />
              {emailError && (
                <p className="text-red-500 text-md mt-1">{emailError}</p>
              )}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full bg-[#00aaff] hover:bg-[#0099ee] text-white py-2.5 rounded-full transition duration-150 text-md font-medium shadow-sm"
              >
                Get OTP
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
