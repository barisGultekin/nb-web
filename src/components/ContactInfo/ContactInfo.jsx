import React from "react";
import { ICONS, useIcon } from "src/hooks/useIcon.jsx";
import "./contactInfo.scss";

import BranchInfo from "src/components/ContactInfo/components/BranchInfo/BranchInfo.jsx";
// TODO: Language support

const ContactInfo = ({ scrollToMeetingForm }) => {
    return (
        <div className="contactInfo">
            <div className="contactUs">
                <img src="/assets/mock/contactUsPics/contactUs.png" alt="contactUs" />
                <div className="contactInfo-wrapper">
                    <div className="contactInfo-description">
                        <h1>Contact Us</h1>
                        <p>Lorem ipsum dolor sit amet, consectet adipiscing elit.</p>
                    </div>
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
            <BranchInfo scrollToMeetingForm={scrollToMeetingForm} />
        </div>
    );
};

export default ContactInfo;
