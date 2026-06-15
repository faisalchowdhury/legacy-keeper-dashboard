import React, { useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router";
import Logo from "../../assets/logo.svg";

export const VerifyOtp: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const email =
    (location.state as { email?: string })?.email || "contact@gmail.com";

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const fullOtp = otp.join("");
    if (fullOtp.length === 6) {
      console.log("Verifying OTP:", fullOtp);
      navigate("/set-new-password");
    } else {
      alert("Please enter the 6-digit OTP");
    }
  };

  const handleReset = () => {
    setOtp(["", "", "", "", "", ""]);
    inputRefs.current[0]?.focus();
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
          <p className="text-xl font-medium text-gray-800 mb-1">Verify OTP</p>
          <p className="text-gray-400 text-md mb-6 font-light">
            Please check your email. We have sent a code to {email}
          </p>

          {/* 6-digit OTP boxes */}
          <div className="flex justify-center gap-3 my-6">
            {otp.map((digit, idx) => (
              <input
                key={idx}
                // ref={(el) => (inputRefs.current[idx] = el)}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                className="w-16 h-16 text-center text-2xl font-semibold border-2 border-gray-300 rounded-md focus:outline-none focus:border-[#00aaff]"
              />
            ))}
          </div>

          <div className="text-center text-sm text-gray-600 mb-4">
            Didn't receive code?{" "}
            <button
              onClick={handleReset}
              className="text-[#00aaff] hover:underline font-medium"
            >
              Reset
            </button>
          </div>

          <p className="text-xs text-gray-500 text-center mb-6">
            Note: If you do not receive the email in your inbox, please check
            your spam or junk folder.
          </p>

          <button
            onClick={handleVerify}
            className="w-full bg-[#00aaff] hover:bg-[#0099ee] text-white py-2.5 rounded-full transition duration-150 text-md font-medium shadow-sm"
          >
            Verify
          </button>
        </div>
      </div>
    </div>
  );
};

export default VerifyOtp;
