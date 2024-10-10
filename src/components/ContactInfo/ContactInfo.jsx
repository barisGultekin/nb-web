import React, { useState } from "react";
import { ICONS, useIcon } from "src/hooks/useIcon.jsx";
import "./contactInfo.scss";
import Button from "src/components/ui/Button/Button.jsx";
import { BUTTON_PROPS } from "src/hooks/useNameMap.jsx";
import FilterPanel from "src/components/FilterPanel/FilterPanel.jsx";
import { branches } from "./mockData.js";
import InfoBox from "src/components/ui/InfoBox/InfoBox.jsx";
import TextInput from "src/components/ui/TextInput/TextInput.jsx";

// TODO: Language support

const BranchSelector = ({ selectedBranch, handleFilterClick }) => {
  const filterNames = branches.map((branch) => branch.name);

  return (
    <div className="branchSelector">
      <FilterPanel
        filters={filterNames}
        buttonIcon={ICONS.LOCATION}
        onFilterClick={handleFilterClick}
        selectedFilter={selectedBranch?.name?.toLowerCase() || ""}
      />
    </div>
  );
};

const ActiveBranch = ({ branch }) => {
  return (
    <>
      <div className="googleMaps">
        <img
          src="/assets/mock/contactUsPics/googleMapsSS.png"
          alt="googleMaps"
        />
      </div>
      <div className="branchInfo-wrapper">
        <div className="branchInfo">
          <h1>{branch?.name}</h1>
          <div className="address">
            <div className="icon">{useIcon(ICONS.LOCATION)}</div>
            <p>{branch?.address}</p>
          </div>
          <div className="phone">
            <div className="icon">{useIcon(ICONS.PHONE)}</div>
            <p>{branch?.phone}</p>
          </div>
        </div>
        <Button text="Book a Meeting" variant={BUTTON_PROPS.VARIANT.PRIMARY} />
      </div>
    </>
  );
};

const ValidationError = ({error}) => {
  return <p className="form-error">{error}</p>;
};

const NotifyMeForm = ({ formData, handleFormDataChange, formErrors }) => {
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

const UpcomingBranch = ({ branch }) => {
  const DEFAULT_CONTACT_INFO = {
    firstName: "",
    lastName: "",
    phoneNumber: "",
    email: "",
  };

  const [contactInfo, setContactInfo] = useState(DEFAULT_CONTACT_INFO);
  const [formErrors, setFormErrors] = useState({});

  const INFOBOX_TITLE = "Coming Soon!";
  const INFOBOX_TEXT =
    `Our ${branch.name} branch is not open yet.` +
    ` Please leave your contact information to be notified when it opens!`;

  const handleContactInfoChange = (event) => {
    let { name, value } = event.target;

    setContactInfo((prev) => ({ ...prev, [name]: value }));
  };

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[0-9]+$/;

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

  const handleOnSubmit = () => {
    if (validateForm()) console.log("Notify me request:", contactInfo);
  };

  return (
    <div className="upcomingBranch">
      <InfoBox title={INFOBOX_TITLE} text={INFOBOX_TEXT} />
      <div className="notifyMeForm-wrapper">
        <NotifyMeForm
          formData={contactInfo}
          handleFormDataChange={handleContactInfoChange}
          formErrors={formErrors}
        />
      </div>
      <Button
        text="Notify Me"
        variant={BUTTON_PROPS.VARIANT.PRIMARY}
        onClick={handleOnSubmit}
      />
    </div>
  );
};

const BranchInfo = () => {
  const [selectedBranch, setSelectedBranch] = useState(branches[0]);

  const handleFilterClick = (filter) => {
    setSelectedBranch(branches.find((branch) => branch.name === filter));
  };

  return (
    <div className="branches">
      <BranchSelector
        selectedBranch={selectedBranch}
        handleFilterClick={handleFilterClick}
      />
      {selectedBranch.active ? (
        <ActiveBranch branch={selectedBranch} />
      ) : (
        <UpcomingBranch branch={selectedBranch} />
      )}
    </div>
  );
};

const ContactInfo = () => {
  return (
    <div className="contactInfo">
      <div className="contactUs">
        <img src="/assets/mock/contactUsPics/contactUs.png" alt="contactUs" />
        <div className="contactInfo-wrapper">
          <h1>Contact Us</h1>
          <p>Lorem ipsum dolor sit amet, consectet adipiscing elit.</p>
          <div className="email">
            <div className="icon"> {useIcon(ICONS.EMAIL_OUTLINED)} </div>
            <p>info@nachhilfebosphorus.com</p>
          </div>
          <div className="socials">
            <div className="icon">{useIcon(ICONS.INSTAGRAM)}</div>
            <div className="icon">{useIcon(ICONS.TIKTOK)}</div>
            <div className="icon">{useIcon(ICONS.LINKEDIN)}</div>
          </div>
        </div>
      </div>
      <BranchInfo />
    </div>
  );
};

export default ContactInfo;
