import React from 'react'
import {ICONS, useIcon} from "src/hooks/useIcon.jsx";

const ContactInfo = () => {
  return (
    <div className="contactInfo">
            <div className="contactUs">
                <img src="/assets/mock/contactUsPics/contactUs.png"  alt="contactUs"/>
                <div className="contactInfo-wrapper">
                    <h1>Contact Us</h1>
                    <p>Lorem ipsum dolor sit amet, consectet adipiscing elit.</p>
                    <div className="email">
                        {useIcon(ICONS.EMAIL)}
                        <p>info@nachhilfebosphorus.com</p>
                    </div>
                    <div className="socials">
                        {useIcon(ICONS.EMAIL)}{useIcon(ICONS.EMAIL)}{useIcon(ICONS.EMAIL)}
                    </div>
                </div>
            </div>
            <div className="branches"></div>
        </div>
  )
}

export default ContactInfo
