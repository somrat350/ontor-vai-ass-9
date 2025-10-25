import React, { useContext, useState } from "react";
import { AuthContext } from "../Context/AuthContext/AuthContext";
import { useLocation, useNavigate } from "react-router";
import { toast } from "react-toastify";

const ForgotPassword = () => {
  const { passwordReset } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const location = useLocation()
  const navigate = useNavigate();
  const prefillEmail = location.state?.email || "";
  const [email, setEmail] = useState(prefillEmail);
  console.log(location);
  

  if (loading) return;

  const handleReset = (e) => {
    e.preventDefault();

    if (!email) {
      toast.error("Please enter your email address!");
      return;
    }

    setLoading(true);

    const actionCodeSettings = {
      url: "http://localhost:5174/login",
      handleCodeInApp: false,
    };

    passwordReset(email, actionCodeSettings)
      .then(() => {
        toast.success("success");
      })
      .catch((error) => {
        toast.error(error);
      });
  };

  return (
    <div className="flex items-center justify-center bg-gray-200 p-6">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-4">
          Forgot Password
        </h2>
        <p className="text-center text-gray-500 mb-6 text-sm">
          Enter your registered email, and we’ll send you a link to reset your
          password.
        </p>

        <form onSubmit={handleReset} className="space-y-5">
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="font-medium text-gray-700">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input input-bordered w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex justify-center">
            <button
              type="submit"
              className="btn bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
            >
              Send Reset Link
            </button>
          </div>
        </form>

        <div className="text-center mt-6">
          <button
            onClick={() => navigate("/login")}
            className="text-sm text-gray-600 hover:text-blue-600 underline"
          >
            Back to Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
