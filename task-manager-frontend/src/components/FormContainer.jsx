import React from "react";
import "./../../src/style.css";

const FormContainer = ({ title, children, onSubmit, submitText }) => (
  <div className="form-container-wrapper">
    <div className="form-container">
      <h2>{title}</h2>
      <form onSubmit={onSubmit}>
        {children}
      </form>
    </div>
  </div>
);

export default FormContainer;
