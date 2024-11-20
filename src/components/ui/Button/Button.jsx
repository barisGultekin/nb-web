import React from "react";
import "./Button.scss";

import { useIcon } from "../../../hooks/useIcon.jsx";
import { BUTTON_PROPS } from "../../../hooks/useNameMap.jsx";

const Button = React.forwardRef(({ variant, state="active", type, text, icon, color, onClick }, ref) => {
    const className = `button ${state} ${type} ${color} ${variant} `;

    const buttonIcon = icon || useIcon();

    const buttonText = text || "Button";

    if (type === BUTTON_PROPS.TYPE.ICON)
        return <button className={className} onClick={onClick}>{buttonIcon}</button>;
    if (type === BUTTON_PROPS.TYPE.ICON_TEXT)
        return (
            <button className={className} onClick={onClick} ref={ref}>
                {buttonIcon} {buttonText}
            </button>
        );

    return <button className={className} onClick={onClick}>{buttonText}</button>;
});

export default Button;
