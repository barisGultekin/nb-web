import React from "react";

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
            placeholder="First Name"
            value={contactInfo.firstName}
            onChange={handleContactInfoChange}
          />
          {formErrors.firstName && <p className="error">{formErrors.firstName}</p>}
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
          {formErrors.lastName && <p className="error">{formErrors.lastName}</p>}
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
          {formErrors.phoneNumber && <p className="error">{formErrors.phoneNumber}</p>}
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
          {formErrors.email && <p className="error">{formErrors.email}</p>}
        </div>
      </div>
    </div>
  );
};

export default ContactInfoForm;