import React, { useState } from "react";
import axios from "axios";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa"; // Import FontAwesome icons

export default function Auth() {
  const [value, setValue] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [isLogin, setIsLogin] = useState(false); // State to toggle between login and signup

  const handleChange = (e) => {
    setValue({
      ...value,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    try {
      const register = await axios.post("http://localhost:8080/register", value);
      console.log(register.data);
      setValue({
        name: "",
        email: "",
        password: "",
      });
      alert("Account created");
    } catch (error) {
      console.error("Error creating account:", error);
      alert("Error creating account. Please try again.");
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      const login = await axios.post("http://localhost:8080/login", {
        email: value.email,
        password: value.password,
      });
      console.log(login.data);
      alert("Logged in successfully");
      // Handle successful login (e.g., redirect, save token, etc.)
    } catch (error) {
      console.error("Error logging in:", error);
      alert("Error logging in. Please check your credentials.");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-[#00C9FF] to-[#92FE9D]">
      <div className="w-80 bg-white p-8 rounded-2xl shadow-2xl transform transition-all duration-500 hover:scale-105">
        <h2 className="font-bold text-gray-800 text-3xl text-center mb-8 transition-all duration-300">
          {isLogin ? "Login" : "Sign Up"}
        </h2>
        <form
          onSubmit={isLogin ? handleLoginSubmit : handleSignupSubmit}
          className="flex flex-col gap-5"
        >
          {!isLogin && (
            <div className="relative">
              <FaUser className="absolute left-3 top-3 text-gray-500" />
              <input
                type="text"
                placeholder="Name"
                onChange={handleChange}
                value={value.name}
                name="name"
                required
                className="pl-10 border-2 border-gray-300 rounded-lg h-12 p-2 w-full focus:outline-none focus:border-[#00B4DB] transition-all duration-300 focus:ring-2 focus:ring-[#00B4DB] focus:ring-opacity-50"
              />
            </div>
          )}
          <div className="relative">
            <FaEnvelope className="absolute left-3 top-3 text-gray-500" />
            <input
              type="email"
              placeholder="Email"
              onChange={handleChange}
              value={value.email}
              name="email"
              required
              className="pl-10 border-2 border-gray-300 rounded-lg h-12 p-2 w-full focus:outline-none focus:border-[#00B4DB] transition-all duration-300 focus:ring-2 focus:ring-[#00B4DB] focus:ring-opacity-50"
            />
          </div>
          <div className="relative">
            <FaLock className="absolute left-3 top-3 text-gray-500" />
            <input
              type="password"
              placeholder="Password"
              value={value.password}
              onChange={handleChange}
              name="password"
              required
              className="pl-10 border-2 border-gray-300 rounded-lg h-12 p-2 w-full focus:outline-none focus:border-[#00B4DB] transition-all duration-300 focus:ring-2 focus:ring-[#00B4DB] focus:ring-opacity-50"
            />
          </div>
          <button
            type="submit"
            className="w-full h-12 mt-4 rounded-full bg-gradient-to-r from-[#00B4DB] to-[#0083B0] text-white font-bold text-lg shadow-lg transition-all duration-300 hover:bg-gradient-to-l hover:from-[#0083B0] hover:to-[#00B4DB] hover:shadow-2xl"
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>
        <div className="text-center mt-4">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-gray-500 underline transition duration-300 hover:text-gray-700"
          >
            {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Login"}
          </button>
        </div>
      </div>
    </div>
  );
}
