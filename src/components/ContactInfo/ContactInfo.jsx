import React from "react";
import { ICONS, useIcon } from "src/hooks/useIcon.jsx";
import "./contactInfo.scss";

import BranchInfo from "src/components/ContactInfo/components/BranchInfo/BranchInfo.jsx";

import { useTranslation } from "react-i18next";
import { T } from "../../hooks/useTranslationMap";

import getImageUrl from "../../utils/getImgUrl";

const ContactInfo = ({ scrollToMeetingForm }) => {
  const { t } = useTranslation();

  return (
    <div className="contactInfo">
      <div className="contactUs">
        <div className="img-wrapper">
          <img src={getImageUrl("site/contactUs.webp")} alt="contactUs" />
        </div>

        <div className="contactInfo-wrapper">
          <div className="contactInfo-description">
            <h1>{t(T.CONTACT_US.TITLE)}</h1>
            <p>{t(T.CONTACT_US.DESCRIPTION)}</p>
          </div>
          <div className="email">
            <div className="icon"> {useIcon(ICONS.EMAIL_OUTLINED)} </div>
            <p>info@nachhilfebosphorus.com</p>
          </div>
          <div className="socials">
            <div className="icon link">{useIcon(ICONS.INSTAGRAM)}</div>
            <div className="icon link">{useIcon(ICONS.TIKTOK)}</div>
            <div className="icon link">{useIcon(ICONS.LINKEDIN)}</div>
          </div>
        </div>
      </div>

      <BranchInfo scrollToMeetingForm={scrollToMeetingForm} />
    </div>
  );
};

export default ContactInfo;
