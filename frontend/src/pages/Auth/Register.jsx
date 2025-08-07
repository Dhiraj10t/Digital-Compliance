import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "../../services/api";
import { motion } from "framer-motion";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    rollNumber: "",
    branch: "",
    semester: "",
    year: "",
    division: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post("/auth/register", {
        ...formData,
        role: "student", // Default role
      });
      toast.success(response.data.message);

      setTimeout(() => navigate("/login"), 1000);
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <ToastContainer />
      <motion.div
        initial={{ opacity: 0, x: "-100%" }} // Start off-screen left
        animate={{ opacity: 1, x: "0%" }} // Move to normal position
        transition={{ duration: 0.8, ease: "easeOut" }} // Smooth effect
        className="flex bg-gray-800 rounded-2xl shadow-lg overflow-hidden w-full max-w-4xl"
      >
        {/* Left Branding Panel */}
        <div className="hidden md:flex w-1/2 bg-gradient-to-br from-purple-700 to-indigo-900 text-white flex-col justify-center items-center text-center p-12 shadow-lg">
          <h1 className="text-5xl font-extrabold tracking-wide">
            Digital Compliance
          </h1>
          <p className="mt-4 text-lg text-gray-200 max-w-md">
            Automate audits, track compliance effortlessly, and stay ahead with
            secure, real-time regulatory management.
          </p>
          <div className="mt-6 w-10 h-1 bg-purple-400 rounded-full"></div>
          {/* <p className="mt-6 text-gray-300 text-sm">
            Developed by{" "}
            <span className="font-bold text-white">Karan Telgad</span>
          </p> */}
        </div>

        {/* Right Form Panel */}
        <motion.div
          initial={{ opacity: 0, x: "100%" }} // Start off-screen right
          animate={{ opacity: 1, x: "0%" }} // Move to normal position
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }} // Slight delay for stagger effect
          className="w-full md:w-1/2 p-10"
        >
          <h2 className="text-3xl font-semibold text-white">Register</h2>
          <p className="text-gray-400 text-sm mt-2">
            Already have an account?{" "}
            <span
              className="text-purple-400 cursor-pointer hover:underline"
              onClick={() => navigate("/login")}
            >
              Login here
            </span>
          </p>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            {/* Name */}
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Full Name"
              className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg focus:ring-2 focus:ring-purple-500"
              required
            />

            {/* Email */}
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email Address"
              className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg focus:ring-2 focus:ring-purple-500"
              required
            />

            {/* Password */}
            <div className="relative">
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg focus:ring-2 focus:ring-purple-500"
                required
              />
              <span className="absolute right-3 top-2.5 text-gray-400 cursor-pointer">
                👁
              </span>
            </div>

            {/* Roll Number */}
            <input
              type="text"
              name="rollNumber"
              value={formData.rollNumber}
              onChange={handleChange}
              placeholder="Roll Number (e.g., SECOD51)"
              className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg focus:ring-2 focus:ring-purple-500"
              required
            />

            {/* Dropdowns: Branch & Semester */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <select
                name="branch"
                value={formData.branch}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg focus:ring-2 focus:ring-purple-500"
                required
              >
                <option value="" disabled>
                  Select Branch
                </option>
                <option value="Computer">Computer</option>
                <option value="Electrical">Electrical</option>
                <option value="Electronics and Telecommunication">
                  Electronics and Telecommunication
                </option>
                <option value="Information Technology">
                  Information Technology
                </option>
                <option value="AI and ML">AI and ML</option>
              </select>

              <select
                name="semester"
                value={formData.semester}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg focus:ring-2 focus:ring-purple-500"
                required
              >
                <option value="" disabled>
                  Select Semester
                </option>
                {[...Array(8).keys()].map((num) => (
                  <option key={num + 1} value={num + 1}>
                    Semester {num + 1}
                  </option>
                ))}
              </select>
            </div>

            {/* Dropdowns: Year & Division */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <select
                name="year"
                value={formData.year}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg focus:ring-2 focus:ring-purple-500"
                required
              >
                <option value="" disabled>
                  Select Year
                </option>
                <option value="1">1st Year</option>
                <option value="2">2nd Year</option>
                <option value="3">3rd Year</option>
                <option value="4">4th Year</option>
              </select>

              <select
                name="division"
                value={formData.division}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg focus:ring-2 focus:ring-purple-500"
                required
              >
                <option value="" disabled>
                  Select Division
                </option>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="D">D</option>
              </select>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-500 transition flex items-center justify-center"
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
                "Register"
              )}
            </button>
          </form>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Register;
