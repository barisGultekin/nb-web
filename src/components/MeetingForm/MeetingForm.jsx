import React, { useState, useEffect } from "react";
import "./MeetingForm.scss";

import { mockData } from "./mockData";

import StepIndicator from "./components/StepIndicator/StepIndicator";
import LocationSelector from "./components/LocationSelector/LocationSelector";
import DateTimePicker from "../DateTimePicker/DateTimePicker.jsx";
import ContactInfoFormBasic from "src/components/ContactInfoFormBasic/ContactInfoFormBasic.jsx";
import ReviewStep from "./components/ReviewStep/ReviewStep";
import FormSubmitSuccessMessage from "src/components/ui/FormSubmitSuccessMessage/FormSubmitSuccessMessage.jsx";

import Button from "../ui/Button/Button";
import { BUTTON_PROPS } from "../../hooks/useNameMap.jsx";

const MeetingForm = ({ refProp }) => {
    // INITIAL FORM STATE
    const [step, setStep] = useState(1);

    const [location, setLocation] = useState("Bremen");
    const [selectedDate, setSelectedDate] = useState("");
    const [availableHours, setAvailableHours] = useState([]);
    const [selectedTime, setSelectedTime] = useState("");
    const [contactInfo, setContactInfo] = useState({
        firstName: "",
        lastName: "",
        phoneNumber: "",
        email: "",
    });
    const [formErrors, setFormErrors] = useState({});
    const [formSubmitted, setFormSubmitted] = useState(false);
    const [isNotifyForm, setIsNotifyForm] = useState(false);

    const branchData = location ? mockData.branches[location] : null;

    // SET AVAILABLE HOURS DEPENDING ON LOCATION AND DATE
    useEffect(() => {
        if (location && branchData && branchData.open && selectedDate) {
            const dateData = branchData.dates.find(
                (entry) => entry.date === selectedDate,
            );
            if (dateData) {
                setAvailableHours(dateData.hours);
            } else {
                setAvailableHours([]);
            }
        }
    }, [location, selectedDate]);

    // FORM VALIDATIONS
    // TODO: Rework form validation.
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]+$/;

    const validateForm = () => {
        const errors = {};
        if (!emailRegex.test(contactInfo.email)) {
            errors.email = "Please enter a valid email address.";
        }
        if (!phoneRegex.test(contactInfo.phoneNumber)) {
            errors.phoneNumber = "Please enter a valid phone number.";
        }
        if (!contactInfo.firstName.trim()) {
            errors.firstName = "First name is required.";
        }
        if (!contactInfo.lastName.trim()) {
            errors.lastName = "Last name is required.";
        }
        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    // FORM HANDLERS
    const handleNext = () => {
        if (step === 1 && location) {
            setStep(2); // Date & Time
        } else if (step === 2 && selectedDate && selectedTime) {
            setStep(3); // Contact Info
        } else if (step === 3 && validateForm()) {
            setStep(4); // Review
        }
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
    };

    const resetForm = () => {
        setStep(1);
        setLocation("");
        setSelectedDate("");
        setSelectedTime("");
        setContactInfo({
            firstName: "",
            lastName: "",
            phoneNumber: "",
            email: "",
        });
        setAvailableHours([]);
        setFormSubmitted(false);
        setIsNotifyForm(false);
        setFormErrors({});
    };

    const handleSubmit = () => {
        if (validateForm()) {
            console.log("Meeting confirmed:", {
                location,
                selectedDate,
                selectedTime,
                contactInfo,
            });
            setFormSubmitted(true);
            setIsNotifyForm(false);
        }
    };

    const handleNotifyMe = () => {
        if (validateForm()) {
            console.log("Notify me request:", contactInfo);
            setFormSubmitted(true);
            setIsNotifyForm(true);
        }
    };

    const handleContactInfoChange = (event) => {
        let { name, value } = event.target;

        setContactInfo((prev) => ({ ...prev, [name]: value }));
    };

    // SUCCESS MESSAGE
    if (formSubmitted) {
        return (
            <FormSubmitSuccessMessage
                isNotifyMe={isNotifyForm}
                buttonOnClick={resetForm}
            />
        );
    }

    // COMPONENT
    return (
        <div className="meeting-form" ref={refProp}>
            <div className="form-content">
                <div className="header">
                    <h1>Book a meeting</h1>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa
                        mi. Aliquam in hendrerit urna
                    </p>
                    <StepIndicator currentStep={step} />
                </div>

                <div className="form-steps">
                    {step === 1 && (
                        <LocationSelector
                            mockData={mockData}
                            location={location}
                            setLocation={setLocation}
                            branchData={branchData}
                            contactInfo={contactInfo}
                            setContactInfo={setContactInfo}
                            formErrors={formErrors}
                            handleContactInfoChange={handleContactInfoChange}
                        />
                    )}

                    {step === 2 && branchData && branchData.open && (
                        <DateTimePicker
                            selectedDate={selectedDate}
                            setSelectedDate={setSelectedDate}
                            selectedTime={selectedTime}
                            setSelectedTime={setSelectedTime}
                            availableHours={availableHours}
                            availabilityData={branchData.dates}
                        />
                    )}

                    {step === 3 && branchData && branchData.open && (
                        <ContactInfoFormBasic
                            formData={contactInfo}
                            handleFormDataChange={handleContactInfoChange}
                            formErrors={formErrors}
                        />
                    )}

                    {step === 4 && (
                        <ReviewStep
                            location={location}
                            selectedDate={selectedDate}
                            selectedTime={selectedTime}
                            contactInfo={contactInfo}
                        />
                    )}
                </div>
            </div>

            <div className="button-bar">
                {step === 1 && (
                    <div className="navigation-buttons">
                        <span></span>
                        {branchData && branchData.open && (
                            <Button
                                onClick={handleNext}
                                text="Next: Date & Time"
                                variant={BUTTON_PROPS.VARIANT.SECONDARY}
                            />
                        )}
                        {branchData && !branchData.open && (
                            <Button
                                onClick={handleNotifyMe}
                                text="Notify Me"
                                variant={BUTTON_PROPS.VARIANT.PRIMARY}
                            />
                        )}
                    </div>
                )}

                {step === 2 && (
                    <div className="navigation-buttons">
                        <Button
                            onClick={handleBack}
                            text="Back: Location"
                            variant={BUTTON_PROPS.VARIANT.TERNARY}
                        />
                        <Button
                            onClick={handleNext}
                            text="Next: Contact Info"
                            variant={BUTTON_PROPS.VARIANT.SECONDARY}
                        />
                    </div>
                )}

                {step === 3 && (
                    <div className="navigation-buttons">
                        <Button
                            onClick={handleBack}
                            text="Back: Date & Time"
                            variant={BUTTON_PROPS.VARIANT.TERNARY}
                        />
                        <Button
                            onClick={handleNext}
                            text="Next: Review"
                            variant={BUTTON_PROPS.VARIANT.SECONDARY}
                        />
                    </div>
                )}

                {step === 4 && (
                    <div className="navigation-buttons">
                        <Button
                            onClick={handleBack}
                            text="Go Back"
                            variant={BUTTON_PROPS.VARIANT.TERNARY}
                        />
                        <Button
                            onClick={handleSubmit}
                            text="Approve Meeting"
                            variant={BUTTON_PROPS.VARIANT.PRIMARY}
                        />
                    </div>
                )}
            </div>
        </div>
    );
};

export default MeetingForm;
