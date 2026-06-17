import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import Logo from "../../assets/logo.svg";
import { useLoginMutation } from "../../redux/features/auth/authApi";
import { useAppDispatch } from "../../redux/hooks";
import { setCredentials } from "../../redux/features/auth/authSlice";
import { showError } from "../../utils/toast";

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [login, { isLoading }] = useLoginMutation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const validate = () => {
    let valid = true;
    if (!email) {
      setEmailError("Email is required");
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError("Email is invalid");
      valid = false;
    } else {
      setEmailError("");
    }
    if (!password) {
      setPasswordError("Password is required");
      valid = false;
    } else {
      setPasswordError("");
    }
    return valid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await login({ email, password }).unwrap();
      dispatch(setCredentials({ user: res.data.user, token: res.data.token }));
      navigate("/dashboard");
    } catch (err: any) {
      showError(
        err?.data?.message || "Login failed. Please check your credentials."
      );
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
          <h2 className="text-4xl font-semibold text-[#00aaff] mb-1">
            Sign to Account!
          </h2>
          <p className="text-gray-400 text-md mb-6 font-light">
            Please enter your email and password to continue.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Input */}
            <div>
              <label className="block text-md font-semibold text-gray-600 mb-1">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 text-md text-gray-400 border border-sky-200 rounded-md focus:outline-none focus:border-sky-400"
              />
              {emailError && (
                <p className="text-red-500 text-[11px] mt-1">{emailError}</p>
              )}
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-md font-semibold text-gray-600 mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  placeholder="**********"
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3 py-2 text-md text-gray-400 border border-sky-200 rounded-md focus:outline-none focus:border-sky-400 tracking-widest placeholder-gray-300"
                />
                <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                  <svg
                    className="w-3 h-3 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
              {passwordError && (
                <p className="text-red-500 text-md mt-1">{passwordError}</p>
              )}
            </div>

            {/* Remember Me / Forgot Password */}
            <div className="flex items-center justify-between text-md text-gray-500">
              <label className="flex items-center cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-3.5 w-3.5 text-[#00aaff] border-gray-300 rounded focus:ring-0 accent-[#00aaff]"
                />
                <span className="ml-1.5 text-gray-500">Remember password</span>
              </label>
              <Link
                to="/forgot-password"
                className="text-[#00aaff] hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#00aaff] hover:bg-[#0099ee] text-white py-2.5 rounded-full transition duration-150 text-md font-medium shadow-sm disabled:opacity-60"
              >
                {isLoading ? "Logging in..." : "Log In"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
