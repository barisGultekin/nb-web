import React from "react";

import TextInput from "src/components/ui/TextInput/TextInput.jsx";
import ValidationError from "src/components/ui/ValidationError/ValidationError.jsx";
import "./ContactInfoFormBasic.scss";

const ContactInfoFormBasic = ({ formData, handleFormDataChange, formErrors }) => {
  return (
    <div className="notifyMeForm">
      <div className="form-row">
        <div className="field">
          <p>First Name</p>
          <TextInput
            type="text"
            name="firstName"
            autoComplete="given-name"
            placeholder="First Name"
            value={formData?.name}
            onChange={handleFormDataChange}
          />
          {formErrors.firstName && (
            <ValidationError error={formErrors.firstName} />
          )}
        </div>
        <div className="field">
          <p>Last Name</p>
          <TextInput
            type="text"
            name="lastName"
            autoComplete="family-name"
            placeholder="Last Name"
            value={formData?.lastName}
            onChange={handleFormDataChange}
          />
          {formErrors.lastName && (
            <ValidationError error={formErrors.lastName} />
          )}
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
            value={formData?.phoneNumber}
            onChange={handleFormDataChange}
          />
          {formErrors.phoneNumber && (
            <ValidationError error={formErrors.phoneNumber} />
          )}
        </div>
        <div className="field">
          <p>Email</p>
          <TextInput
            type="email"
            name="email"
            autoComplete="email"
            placeholder="Email"
            value={formData?.email}
            onChange={handleFormDataChange}
          />
          {formErrors.email && <ValidationError error={formErrors.email} />}
        </div>
      </div>
    </div>
  );
};

export default ContactInfoFormBasic;
