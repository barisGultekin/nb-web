import React, { useState, useEffect } from "react";
import { mockData } from "./mockData"; // Importing the mock data
import "./MeetingForm.scss";

const MeetingForm = () => {
  const [step, setStep] = useState(1);
  const [location, setLocation] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [availableHours, setAvailableHours] = useState([]);
  const [selectedTime, setSelectedTime] = useState("");
  const [contactInfo, setContactInfo] = useState({
    firstName: "",
    lastName: "",
    phoneNumber: "",
    email: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isNotifyForm, setIsNotifyForm] = useState(false); // To differentiate between Notify and Booking

  const branchData = location ? mockData.branches[location] : null;

  useEffect(() => {
    if (location && branchData && branchData.open && selectedDate) {
      const dateData = branchData.dates.find(
        (entry) => entry.date === selectedDate
      );
      if (dateData) {
        setAvailableHours(dateData.hours);
      } else {
        setAvailableHours([]);
      }
    }
  }, [location, selectedDate]);

  const handleNext = () => {
    if (step === 1 && location) setStep(2); // Move to Date & Time selection
    else if (step === 2 && selectedDate && selectedTime)
      setStep(3); // Move to Contact Info
    else if (step === 3 && contactInfo.firstName && contactInfo.email)
      setStep(4); // Move to Review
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
  };

  const handleSubmit = () => {
    console.log("Meeting confirmed:", {
      location,
      selectedDate,
      selectedTime,
      contactInfo,
    });
    setFormSubmitted(true); // Show success message
    setIsNotifyForm(false); // This is a booking form
  };

  const handleNotifyMe = () => {
    console.log("Notify me request:", contactInfo);
    setFormSubmitted(true); // Show success message
    setIsNotifyForm(true); // This is a notify form
  };

  const renderStepIndicator = () => {
    const steps = ["Location", "Date & Time", "Contact Info", "Review"];

    return (
      <div className="step-indicator">
        {steps.map((stepLabel, index) => (
          <div
            key={index}
            className={`step-item ${step === index + 1 ? "active" : ""} ${
              step > index + 1 ? "completed" : ""
            }`}
          >
            <span className="step-number">{index + 1}</span>
            <span className="step-label">{stepLabel}</span>
          </div>
        ))}
      </div>
    );
  };

  if (formSubmitted) {
    return (
      <div className="meeting-form">
        <div className="header">
          <h1>
            {isNotifyForm
              ? "You’ve been added to our notification list!"
              : "Your meeting is booked!"}
          </h1>
          <p>
            {isNotifyForm
              ? "We’ll notify you as soon as the branch opens. Thank you for your interest!"
              : "Your meeting has been successfully booked. We’ll see you soon!"}
          </p>
          <button onClick={resetForm}>Start a New Request</button>
        </div>
      </div>
    );
  }

  return (
    <div className="meeting-form">
      <div className="form-content">
        <div className="header">
          <h1>Book a meeting</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa
            mi. Aliquam in hendrerit urna
          </p>
          {renderStepIndicator()}
        </div>

        {step === 1 && (
          <div className="step">
            <select
              value={location}
              onChange={(e) => {
                setLocation(e.target.value);
                setSelectedDate(""); // Reset date and time on location change
                setSelectedTime("");
              }}
            >
              <option value="">Choose a location</option>
              {Object.keys(mockData.branches).map((branch) => (
                <option key={branch} value={branch}>
                  {branch}
                </option>
              ))}
            </select>
          </div>
        )}

        {step === 2 && branchData && branchData.open && (
          <div className="step">
            <div>
              <h3>Select a Date</h3>
              <div>
                {branchData.dates.map((entry) => (
                  <button
                    key={entry.date}
                    className={selectedDate === entry.date ? "selected" : ""}
                    onClick={() => {
                      setSelectedDate(entry.date);
                      setSelectedTime(""); // Reset time when a new date is selected
                    }}
                  >
                    {entry.date}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3>Select a Time</h3>
              <div>
                {availableHours.map((hour) => (
                  <button
                    key={hour.time}
                    className={selectedTime === hour.time ? "selected" : ""}
                    disabled={!hour.available}
                    onClick={() => setSelectedTime(hour.time)}
                  >
                    {hour.time} {hour.available ? "" : "(Busy)"}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {branchData && !branchData.open && (
          <div className="step">
            <h2>{location}: Notify Me</h2>
            <p>
              This branch is not open yet. Please leave your information to be
              notified when it opens!
            </p>
            <input
              type="text"
              placeholder="First Name"
              value={contactInfo.firstName}
              onChange={(e) =>
                setContactInfo({ ...contactInfo, firstName: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Last Name"
              value={contactInfo.lastName}
              onChange={(e) =>
                setContactInfo({ ...contactInfo, lastName: e.target.value })
              }
            />
            <input
              type="tel"
              placeholder="Phone Number"
              value={contactInfo.phoneNumber}
              onChange={(e) =>
                setContactInfo({ ...contactInfo, phoneNumber: e.target.value })
              }
            />
            <input
              type="email"
              placeholder="Email"
              value={contactInfo.email}
              onChange={(e) =>
                setContactInfo({ ...contactInfo, email: e.target.value })
              }
            />
            <div className="navigation-buttons">
              <button onClick={handleNotifyMe}>Notify Me</button>
            </div>
          </div>
        )}

        {step === 3 && branchData && branchData.open && (
          <div className="step">
            <input
              type="text"
              placeholder="First Name"
              value={contactInfo.firstName}
              onChange={(e) =>
                setContactInfo({ ...contactInfo, firstName: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Last Name"
              value={contactInfo.lastName}
              onChange={(e) =>
                setContactInfo({ ...contactInfo, lastName: e.target.value })
              }
            />
            <input
              type="tel"
              placeholder="Phone Number"
              value={contactInfo.phoneNumber}
              onChange={(e) =>
                setContactInfo({ ...contactInfo, phoneNumber: e.target.value })
              }
            />
            <input
              type="email"
              placeholder="Email"
              value={contactInfo.email}
              onChange={(e) =>
                setContactInfo({ ...contactInfo, email: e.target.value })
              }
            />
          </div>
        )}

        {step === 4 && (
          <div className="step">
            <h2>Step 4: Review & Approve</h2>
            <p>
              <strong>Location:</strong> {location}
            </p>
            <p>
              <strong>Date:</strong> {selectedDate}
            </p>
            <p>
              <strong>Time:</strong> {selectedTime}
            </p>
            <p>
              <strong>First Name:</strong> {contactInfo.firstName}
            </p>
            <p>
              <strong>Last Name:</strong> {contactInfo.lastName}
            </p>
            <p>
              <strong>Phone Number:</strong> {contactInfo.phoneNumber}
            </p>
            <p>
              <strong>Email:</strong> {contactInfo.email}
            </p>
            <div className="navigation-buttons">
              <button onClick={handleBack}>Go Back</button>
              <button onClick={handleSubmit}>Approve Meeting</button>
            </div>
          </div>
        )}
      </div>

      <div className="button-bar">
        {step === 1 && (
          <div className="navigation-buttons">
            {branchData && branchData.open && (
              <button onClick={handleNext}>Next: Date & Time</button>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="navigation-buttons">
            <button onClick={handleBack}>Back: Location</button>
            <button onClick={handleNext}>Next: Contact Info</button>
          </div>
        )}

        {step === 3 && (
          <div className="navigation-buttons">
            <button onClick={handleBack}>Back: Date & Time</button>
            <button onClick={handleNext}>Next: Review</button>
          </div>
        )}

        {step === 4 && (
          <div className="navigation-buttons">
            <button onClick={handleBack}>Go Back</button>
            <button onClick={handleSubmit}>Approve Meeting</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MeetingForm;
