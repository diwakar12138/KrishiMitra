
import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import AuthLayout from "../components/auth/AuthLayout";
import InputField from "../components/auth/InputField";
import { forgotPassword } from "../services/authServices";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error("Please enter your email.");
      return;
    }

    try {
      setLoading(true);
      const response = await forgotPassword(email);
      toast.success(response.message);
      setSubmitted(true);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to process request."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Forgot Password?"
      subtitle="Enter your registered email to receive a password reset link."
    >
      {submitted ? (
        <div className="space-y-5">
          <p className="text-sm text-gray-600 leading-relaxed">
            If an account exists with this email, a password reset link will
            be sent. Please check your inbox.
          </p>

          <Link
            to="/login"
            className="block text-center w-full bg-green-700 hover:bg-green-800 text-white py-3 rounded-xl font-semibold transition"
          >
            Back to Login
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-2">
          <InputField
            label="Email"
            type="email"
            name="email"
            placeholder="Enter your registered email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 bg-green-700 hover:bg-green-800 disabled:opacity-60 text-white py-3 rounded-xl font-semibold transition"
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>

          <p className="text-center mt-6 text-gray-600 text-sm">
            Remember your password?{" "}
            <Link
              to="/login"
              className="text-green-700 font-semibold hover:underline"
            >
              Login
            </Link>
          </p>
        </form>
      )}
    </AuthLayout>
  );
}

export default ForgotPassword;
