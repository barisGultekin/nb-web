import React from "react";
import "./Button.scss";

import { useIcon } from "../../../hooks/useIcon.jsx";

const Button = ({ variant, state, type, text }) => {
  const className = `button button-${variant} button-${state} button-${type}`;

  const icon = useIcon();

  const buttonText = text || "Button";

  if (type === "icon") return <button className={className}>{icon}</button>;
  if (type === "icon-text")
    return (
      <button className={className}>
        {icon} {buttonText}
      </button>
    );

  return <button className={className}>{buttonText}</button>;
};

export default Button;
