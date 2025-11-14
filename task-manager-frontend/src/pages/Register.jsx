import React, { useState } from "react";
import axiosInstance from "../api/axios";
import FormContainer from "../components/FormContainer";
import FormInput from "../components/FormInput";
import Button from "../components/button";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    password2: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Optional: check if passwords match before sending
    if (formData.password !== formData.password2) {
      alert("Passwords do not match!");
      return;
    }

    try {
      await axiosInstance.post("/register/", formData);
      navigate("/login");
    } catch (err) {
      alert("Registration failed!");
    }
  };

  return (
    <FormContainer title="Register" onSubmit={handleSubmit}>
      <FormInput
        label="Username"
        type="text"
        name="username"
        value={formData.username}
        onChange={handleChange}
      />
      <FormInput
        label="Email"
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
      />
      <FormInput
        label="Password"
        type="password"
        name="password"
        value={formData.password}
        onChange={handleChange}
      />
      <FormInput
        label="Confirm Password"
        type="password"
        name="password2"
        value={formData.password2}
        onChange={handleChange}
      />
      <Button type="submit" text="Register" />
      <p className="text-center mt-2 text-sm">
        Already have an account?{" "}
      <button
        type="button"
        onClick={() => navigate("/login")}
        className="inline-button"
      >
        Login
      </button>
      </p>
    </FormContainer>
  );
};

export default Register;
