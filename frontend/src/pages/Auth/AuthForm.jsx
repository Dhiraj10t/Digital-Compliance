import { useState } from "react";

const AuthForm = ({ isLogin, onSubmit, formData, setFormData, loading }) => {
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="w-full md:w-1/2 p-10">
      <h2 className="text-3xl font-semibold text-white">
        {isLogin ? "Login" : "Register"}
      </h2>
      <form className="mt-6 space-y-4" onSubmit={onSubmit}>
        {!isLogin && (
          <input
            type="text"
            name="name"
            value={formData.name || ""}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg"
            required
          />
        )}

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg"
          required
        />

        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Password"
          className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg"
          required
        />

        {!isLogin && (
          <>
            <input
              type="text"
              name="rollNumber"
              value={formData.rollNumber || ""}
              onChange={handleChange}
              placeholder="Roll Number"
              className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg"
              required
            />
            <select
              name="branch"
              value={formData.branch || ""}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg"
              required
            >
              <option value="" disabled>
                Select Branch
              </option>
              <option value="Computer">Computer</option>
              <option value="IT">IT</option>
            </select>
          </>
        )}

        <button
          type="submit"
          className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-500"
          disabled={loading}
        >
          {loading ? "Loading..." : isLogin ? "Login" : "Register"}
        </button>
      </form>
    </div>
  );
};

export default AuthForm;
