import React, { useState } from "react";

import "./UpcomingBranch.scss";

import InfoBox from "src/components/ui/InfoBox/InfoBox.jsx";
import ContactInfoFormBasic from "src/components/ContactInfoFormBasic/ContactInfoFormBasic.jsx";
import Button from "src/components/ui/Button/Button.jsx";
import FormSubmitSuccessMessage from "src/components/ui/FormSubmitSuccessMessage/FormSubmitSuccessMessage.jsx";

import { BUTTON_PROPS } from "src/hooks/useNameMap.jsx";

import { useTranslation } from "react-i18next";
import { T } from "../../../../../hooks/useTranslationMap";

const UpcomingBranch = ({ branch }) => {
    const { t } = useTranslation();

    const DEFAULT_CONTACT_INFO = {
        firstName: "",
        lastName: "",
        phoneNumber: "",
        email: "",
    };
    const INFOBOX_TITLE = t(T.CONTACT_FORM.TITLE);
    const INFOBOX_TEXT = t(T.CONTACT_FORM.DESCRIPTION);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]+$/;

    const [contactInfo, setContactInfo] = useState(DEFAULT_CONTACT_INFO);
    const [formErrors, setFormErrors] = useState({});
    const [isFormSubmitted, setIsFormSubmitted] = useState(false);

    const validateForm = () => {
        const errors = {};
        if (!emailRegex.test(contactInfo?.email)) {
            errors.email = "Please enter a valid email address.";
        }
        if (!phoneRegex.test(contactInfo?.phoneNumber)) {
            errors.phoneNumber = "Please enter a valid phone number.";
        }
        if (!contactInfo?.firstName.trim()) {
            errors.firstName = "First name is required.";
        }
        if (!contactInfo?.lastName.trim()) {
            errors.lastName = "Last name is required.";
        }
        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleContactInfoChange = (event) => {
        let { name, value } = event.target;

        setContactInfo((prev) => ({ ...prev, [name]: value }));
    };

    const handleOnSubmit = () => {
        if (validateForm()) {
            console.log("Notify me request:", contactInfo);
            setIsFormSubmitted(true);
        }
    };

    const handleResetForm = () => {
        setIsFormSubmitted(false);
    };

    return (
        <div className="upcomingBranch">
            {isFormSubmitted ? (
                <div className="successMessage-wrapper">
                    <FormSubmitSuccessMessage
                        isNotifyMe={true}
                        buttonOnClick={handleResetForm}
                    />
                </div>
            ) : (
                <>
                    <InfoBox title={INFOBOX_TITLE} text={INFOBOX_TEXT} />
                    <div className="notifyMeForm-wrapper">
                        <ContactInfoFormBasic
                            formData={contactInfo}
                            handleFormDataChange={handleContactInfoChange}
                            formErrors={formErrors}
                        />
                    </div>
                    <Button
                        text={t(T.CONTACT_FORM.NOTIFY_BUTTON)}
                        variant={BUTTON_PROPS.VARIANT.PRIMARY}
                        onClick={handleOnSubmit}
                    />
                </>
            )}
        </div>
    );
};

export default UpcomingBranch;
