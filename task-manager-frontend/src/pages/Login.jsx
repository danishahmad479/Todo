import React, { useState } from "react";
import axiosInstance from "../api/axios";
import FormContainer from "../components/FormContainer";
import FormInput from "../components/FormInput";
import Button from "../components/button";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [error, setError] = useState(""); // ✅ error state
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.username) {
    setError("Username is required!");
    setTimeout(() => setError(""), 2000);
    return;
  }

    if (!formData.password) {
      setError("Password is required!");
      setTimeout(() => setError(""), 2000);
      return;
    }
    try {
      const res = await axiosInstance.post("/login/", formData);
      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);
      navigate("/tasks");
    } catch (err) {
      setError("Invalid credentials!"); // show error
      setTimeout(() => setError(""), 2000); // hide after 2 seconds
    }
  };

  return (
    <FormContainer title="Login" onSubmit={handleSubmit}>
      {/* Error message below the heading */}
      {error && (
        <p className="text-red-500 text-center mb-2">{error}</p>
      )}

      <FormInput
        label="Username"
        type="text"
        name="username"
        value={formData.username}
        onChange={handleChange}
        placeholder="Enter your username"
        required
      />
      <FormInput
        label="Password"
        type="password"
        name="password"
        value={formData.password}
        onChange={handleChange}
        placeholder="Enter your password"
        required
      />
      <Button type="submit" text="Login" />

      <p className="text-center mt-3 text-sm">
        Don’t have an account?{" "}
        <button
          type="button"
          onClick={() => navigate("/register")}
          className="inline-button text-blue-500 hover:underline"
        >
          Register
        </button>
      </p>
    </FormContainer>
  );
};

export default Login;
