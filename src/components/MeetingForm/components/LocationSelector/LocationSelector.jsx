import React from "react";
import './LocationSelector.scss';

import SelectInput from "../../../ui/SelectInput/SelectInput";
import TextInput from "../../../ui/TextInput/TextInput";

const LocationSelector = ({
  mockData,
  location,
  setLocation,
  branchData,
  contactInfo,
  setContactInfo,
  handleContactInfoChange,
  formErrors,
}) => {
  return (
    <div className="location step">
      <div className="location-selector">
        <p>Select a location</p>
        <SelectInput
          value={location}
          onChange={(selectedValue) => {
            setLocation(selectedValue);
          }}
          options={Object.keys(mockData.branches).map((branch) => ({
            value: branch,
            label: branch,
          }))}
          placeholder="Choose a location"
        />
        {branchData && !branchData.open && (
          <div className="info-box">
            <h2>Coming Soon!</h2>
            <p>
              {location} branch is not open yet. Please leave your information
              to be notified when it opens!
            </p>
          </div>
        )}
      </div>

      <div className="location-content">
        {branchData && !branchData.open && (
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
        )}

        {branchData && branchData.open && (
          <div>
            <h2>{location}</h2>
          </div>
        )}
      </div>
    </div>
  );
};

export default LocationSelector;
