import React, { useState } from "react";
import { useNavigate } from "react-router";
import Logo from "../../assets/logo.svg";

export const SetNewPassword: React.FC = () => {
  const navigate = useNavigate();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [newPasswordError, setNewPasswordError] = useState("");
  const [confirmError, setConfirmError] = useState("");

  const validate = () => {
    let valid = true;
    if (!newPassword) {
      setNewPasswordError("New password is required");
      valid = false;
    } else if (newPassword.length < 6) {
      setNewPasswordError("Password must be at least 6 characters");
      valid = false;
    } else {
      setNewPasswordError("");
    }
    if (!confirmPassword) {
      setConfirmError("Please confirm your password");
      valid = false;
    } else if (newPassword !== confirmPassword) {
      setConfirmError("Passwords do not match");
      valid = false;
    } else {
      setConfirmError("");
    }
    return valid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      console.log("Password reset:", newPassword);
      navigate("/login");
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
          <h2 className="text-4xl font-semibold text-[#00aaff] mb-6">Login</h2>
          <p className="text-xl font-medium text-gray-800 mb-6">
            Set new password
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-md font-semibold text-gray-600 mb-1">
                New Password
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-3 py-2 text-md text-gray-400 border border-sky-200 rounded-md focus:outline-none focus:border-sky-400"
                placeholder="New Password"
              />
              {newPasswordError && (
                <p className="text-red-500 text-md mt-1">{newPasswordError}</p>
              )}
            </div>

            <div>
              <label className="block text-md font-semibold text-gray-600 mb-1">
                Confirm New Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-3 py-2 text-md text-gray-400 border border-sky-200 rounded-md focus:outline-none focus:border-sky-400"
                placeholder="Confirm New Password"
              />
              {confirmError && (
                <p className="text-red-500 text-md mt-1">{confirmError}</p>
              )}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full bg-[#00aaff] hover:bg-[#0099ee] text-white py-2.5 rounded-full transition duration-150 text-md font-medium shadow-sm"
              >
                Reset Password
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SetNewPassword;
