import React from "react";

import TextInput from "../../../ui/TextInput/TextInput";

const ContactInfoForm = ({ contactInfo, handleContactInfoChange }) => {
  return (
    <div className="step info-form">
      <div className="form-row">
        <div className="field">
          <p>First Name</p>
          <TextInput
            type="text"
            name="firstName"
            placeholder="First Name"
            value={contactInfo.firstName}
            onChange={handleContactInfoChange}
          />
        </div>

        <div className="field">
          <p>Last Name</p>
          <TextInput
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={contactInfo.lastName}
            onChange={handleContactInfoChange}
          />
        </div>
      </div>

      <div className="form-row">
        <div className="field">
          <p>Phone Number</p>
          <TextInput
            type="tel"
            name="phoneNumber"
            placeholder="Phone Number"
            value={contactInfo.phoneNumber}
            onChange={handleContactInfoChange}
          />
        </div>
        <div className="field">
          <p>Email</p>
          <TextInput
            type="email"
            name="email"
            placeholder="Email"
            value={contactInfo.email}
            onChange={handleContactInfoChange}
          />
        </div>
      </div>
    </div>
  );
};

export default ContactInfoForm;
