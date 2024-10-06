import React from "react";
import './ContactInfoForm.scss';

import TextInput from "../../../ui/TextInput/TextInput";

const ContactInfoForm = ({ contactInfo, handleContactInfoChange, formErrors }) => {
  return (
    <div className="step info-form">
      <div className="form-row">
        <div className="field">
          <p>First Name</p>
          <TextInput
            type="text"
            name="firstName"
            autoComplete="given-name"
            placeholder="First Name"
            value={contactInfo.firstName}
            onChange={handleContactInfoChange}
          />
          {formErrors.firstName && <p className="form-error">{formErrors.firstName}</p>}
        </div>

        <div className="field">
          <p>Last Name</p>
          <TextInput
            type="text"
            name="lastName"
            autoComplete="family-name"
            placeholder="Last Name"
            value={contactInfo.lastName}
            onChange={handleContactInfoChange}
          />
          {formErrors.lastName && <p className="form-error">{formErrors.lastName}</p>}
        </div>
      </div>

      <div className="form-row">
        <div className="field">
          <p>Phone Number</p>
          <TextInput
            type="tel"
            name="phoneNumber"
            autoComplete="tel"
            placeholder="Phone Number"
            value={contactInfo.phoneNumber}
            onChange={handleContactInfoChange}
          />
          {formErrors.phoneNumber && <p className="form-error">{formErrors.phoneNumber}</p>}
        </div>

        <div className="field">
          <p>Email</p>
          <TextInput
            type="email"
            name="email"
            autoComplete="email"
            placeholder="Email"
            value={contactInfo.email}
            onChange={handleContactInfoChange}
          />
          {formErrors.email && <p className="form-error">{formErrors.email}</p>}
        </div>
      </div>
    </div>
  );
};

export default ContactInfoForm;