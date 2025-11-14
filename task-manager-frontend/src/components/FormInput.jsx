import React from "react";
import "./../../src/style.css"

const FormInput = ({ label, type, name, value, onChange, placeholder }) => (
  <div>
    <label className="form-input-label">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="form-input"
    />
  </div>
);

export default FormInput;
