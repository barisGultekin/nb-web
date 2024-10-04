import React from "react";
import "./Button.scss";

import { useIcon } from "../../../hooks/useIcon.jsx";
import { BUTTON_PROPS } from "../../../hooks/useNameMap.jsx";

const Button = ({ variant, state, type, text, icon }) => {
    const className = `button button-${variant} button-${state} button-${type}`;

    const buttonIcon = icon || useIcon();

    const buttonText = text || "Button";

    if (type === BUTTON_PROPS.TYPE.ICON)
        return <button className={className}>{buttonIcon}</button>;
    if (type === BUTTON_PROPS.TYPE.ICON_TEXT)
        return (
            <button className={className}>
                {buttonIcon} {buttonText}
            </button>
        );

    return <button className={className}>{buttonText}</button>;
};

export default Button;
