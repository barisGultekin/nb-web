import React from "react";
import "./Button.scss";

import { useIcon } from "../../../hooks/useIcon.jsx";
import { BUTTON_PROPS } from "../../../hooks/useNameMap.jsx";


const Button = ({ variant, state, type, text, icon, color, onClick }) => {
    const className = `button ${state} ${type} ${color} ${variant} `;

    const buttonIcon = icon || useIcon();

    const buttonText = text || "Button";

    if (type === BUTTON_PROPS.TYPE.ICON)
        return <button className={className} onClick={onClick}>{buttonIcon}</button>;
    if (type === BUTTON_PROPS.TYPE.ICON_TEXT)
        return (
            <button className={className} onClick={onClick}>
                {buttonIcon} {buttonText}
            </button>
        );

    return <button className={className} onClick={onClick}>{buttonText}</button>;
};

export default Button;
