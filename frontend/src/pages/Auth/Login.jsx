import { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import api from "../../services/api";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { motion } from "framer-motion";

const Login = () => {
  const { login } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "student", // Default role selection
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.post("/auth/login", formData);
      const { token, ...userData } = response.data;

      localStorage.setItem("token", token);
      login(userData);
      navigate("/dashboards");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <ToastContainer />
      <motion.div
        className="flex bg-gray-800 rounded-2xl shadow-lg overflow-hidden w-full max-w-4xl"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {/* Left Branding Panel */}
        <motion.div
          className="hidden md:flex w-1/2 bg-gradient-to-br from-purple-700 to-indigo-900 text-white flex-col justify-center items-center text-center p-12 shadow-lg"
          initial={{ x: "-100vw" }}
          animate={{ x: 0 }}
          transition={{ type: "spring", stiffness: 80, damping: 15 }}
        >
          <h1 className="text-5xl font-extrabold tracking-wide">
            Digital Compliance
          </h1>
          <p className="mt-4 text-lg text-gray-200 max-w-md">
            Automate audits, track compliance effortlessly, and stay ahead with
            secure, real-time regulatory management.
          </p>
          <div className="mt-6 w-10 h-1 bg-purple-400 rounded-full"></div>

          {/* Developer Credit
          <p className="mt-6 text-gray-300 text-sm">
            Developed by{" "}
            <span className="font-bold text-white"></span>
          </p> */}
        </motion.div>

        {/* Right Form Panel */}
        <motion.div
          className="w-full md:w-1/2 p-10"
          initial={{ x: "100vw" }}
          animate={{ x: 0 }}
          transition={{ type: "spring", stiffness: 80, damping: 15 }}
        >
          <h2 className="text-3xl font-semibold text-white">Login</h2>
          <p className="text-gray-400 text-sm mt-2">
            Don't have an account?{" "}
            <span
              className="text-purple-400 cursor-pointer hover:underline"
              onClick={() => navigate("/register")}
            >
              Register here
            </span>
          </p>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            {/* Role Selection Dropdown */}
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg focus:ring-2 focus:ring-purple-500"
              required
            >
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
            </select>

            {/* Email Input */}
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg focus:ring-2 focus:ring-purple-500"
              required
            />

            {/* Password Input */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg focus:ring-2 focus:ring-purple-500"
                required
              />
              <span
                className="absolute right-3 top-2.5 text-gray-400 cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "🙈" : "👁"}
              </span>
            </div>

            {/* Forgot Password */}
            <div className="text-right">
              <span
                className="text-purple-400 cursor-pointer hover:underline"
                onClick={() => navigate("/forgot-password")}
              >
                Forgot password?
              </span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className={`w-full bg-purple-600 text-white py-2 rounded-lg transition flex items-center justify-center ${
                loading
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-purple-500"
              }`}
              disabled={loading}
            >
              {loading ? (
                <svg
                  className="w-5 h-5 mr-2 animate-spin"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 108 8h-4l3 3 3-3h-4a8 8 0 01-8 8z"
                  ></path>
                </svg>
              ) : (
                "Login"
              )}
            </button>
          </form>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Login;
