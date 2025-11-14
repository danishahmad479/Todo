import React from "react";
import "./../style.css"; // make sure path is correct

const Button = ({ type = "button", text, className = "" }) => {
  return (
    <button
      type={type}
      className={`form-button ${className}`}
    >
      {text}
    </button>
  );
};

export default Button;
