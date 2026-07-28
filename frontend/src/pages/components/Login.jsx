import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../service/api";

export default function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [success, setSuccess] = useState("");
  const [serverError, setServerError] = useState("");

  const handleChange = (e) => {
    setSuccess("");
    setServerError("");

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validateForm = () => {
    if (!formData.email.trim()) {
      alert("Please provide email");
      return false;
    }

    if (!formData.password.trim()) {
      alert("Please provide password");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      const response = await API.post("/student/login", formData);

      setSuccess(response.data.message);
      localStorage.setItem("token", response.data.token);

      console.log(response.data);

      // Redirect after successful login
      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch (error) {
      setServerError(
        error.response?.data?.message || "Something went wrong!"
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-8">
          Student Login
        </h1>

        {success && (
          <div className="mb-5 rounded-lg border border-green-500 bg-green-100 p-3 text-green-700">
            {success}
          </div>
        )}

        {serverError && (
          <div className="mb-5 rounded-lg border border-red-500 bg-red-100 p-3 text-red-700">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Email
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Login
          </button>

          {/* Register Link */}
          <p className="text-center text-gray-600">
            Don't have an account?{" "}
            <span
              onClick={() => navigate("/register")}
              className="cursor-pointer font-semibold text-blue-600 hover:underline"
            >
              Register
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}