import React, { useState } from "react";
import { ICONS, useIcon } from "src/hooks/useIcon.jsx";
import "./contactInfo.scss";
import Button from "src/components/ui/Button/Button.jsx";
import { BUTTON_PROPS } from "src/hooks/useNameMap.jsx";
import FilterPanel from "src/components/FilterPanel/FilterPanel.jsx";
import { branches } from "./mockData.js";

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
      <div className="googleMaps">
        <img
          src="/assets/mock/contactUsPics/googleMapsSS.png"
          alt="googleMaps"
        />
      </div>
      <div className="branchInfo-wrapper">
        <div className="branchInfo">
          <h1>{selectedBranch.name}</h1>
          <div className="address">
            <div className="icon">{useIcon(ICONS.LOCATION)}</div>
            <p>{selectedBranch.address}</p>
          </div>
          <div className="phone">
            <div className="icon">{useIcon(ICONS.PHONE)}</div>
            <p>{selectedBranch.phone}</p>
          </div>
        </div>
        <Button text="Book a Meeting" variant={BUTTON_PROPS.VARIANT.PRIMARY} />
      </div>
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
