import React from "react";
import './ReviewStep.scss';

const ReviewStep = ({ location, selectedDate, selectedTime, contactInfo }) => {
  return (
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
    </div>
  );
};

export default ReviewStep;