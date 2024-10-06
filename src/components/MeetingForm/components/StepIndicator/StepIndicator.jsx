import React from "react";
import './StepIndicator.scss';

const StepIndicator = ({ currentStep }) => {
  const steps = ["Location", "Date & Time", "Contact Info", "Confirm Booking"];

  return (
    <div className="step-indicator">
      {steps.map((stepLabel, index) => (
        <div
          key={index}
          className={`step-item ${currentStep === index + 1 ? "active" : ""} ${
            currentStep > index + 1 ? "completed" : ""
          }`}
        >
          <span className="step-number">{index + 1}</span>
          <span className="step-label">{stepLabel}</span>
        </div>
      ))}
    </div>
  );
};

export default StepIndicator;