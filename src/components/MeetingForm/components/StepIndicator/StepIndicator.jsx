import React from "react";
import './StepIndicator.scss';

import { useTranslation } from "react-i18next";
import { T } from "../../../../hooks/useTranslationMap";

const StepIndicator = ({ currentStep }) => {
  const { t } = useTranslation();

  const steps = [t(T.MEETING_FORM.STEPS.LOCATION), t(T.MEETING_FORM.STEPS.DATE_TIME), t(T.MEETING_FORM.STEPS.CONTACT_INFO), t(T.MEETING_FORM.STEPS.CONFIRM)];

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