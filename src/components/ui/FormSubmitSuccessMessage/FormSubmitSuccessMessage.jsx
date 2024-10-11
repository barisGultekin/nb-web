import React from "react";

import "./FormSubmitSuccessMessage.scss";

import Button from "src/components/ui/Button/Button.jsx";

import { BUTTON_PROPS } from "src/hooks/useNameMap.jsx";

// TODO: Refactor into a proper component with dynamic context or design? 

const FormSubmitSuccessMessage = ({isNotifyMe, buttonOnClick}) => {
    return (
        <div className="meeting-form success-message">
            <div className="header">
                <h1>
                    {isNotifyMe
                        ? "You’ve been added to our notification list!"
                        : "Your meeting is booked!"}
                </h1>
                <p>
                    {isNotifyMe
                        ? "We’ll notify you as soon as the branch opens. Thank you for your interest!"
                        : "Your meeting has been successfully booked. We’ll see you soon!"}
                </p>
            </div>
            <div className="success-img-wrapper">
                <img src="assets/mock/uiPics/approval.png" alt="Approved" />
            </div>
            <div className="button-bar">
                <Button
                    onClick={buttonOnClick}
                    text="Start a New Request"
                    variant={BUTTON_PROPS.VARIANT.PRIMARY}
                />
            </div>
        </div>
    );
};

export default FormSubmitSuccessMessage;
