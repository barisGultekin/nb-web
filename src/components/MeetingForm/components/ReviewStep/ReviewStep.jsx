import React from "react";
import "./ReviewStep.scss";

import { useIcon, ICONS } from "../../../../hooks/useIcon";

const ReviewStep = ({ location, selectedDate, selectedTime, contactInfo }) => {
  return (
    <div className="step review-step">
      <p>Your Booking</p>
      <div className="review-list">
        <div className="review-column">
          <div className="review-item">
            <div className="icon">{useIcon(ICONS.LOCATION)}</div>
            <p>{location}</p>
          </div>
          <div className="review-item">
            <div className="icon">{useIcon(ICONS.CALENDAR)}</div>
            <p>{selectedDate}</p>
          </div>
          <div className="review-item">
            <div className="icon">{useIcon(ICONS.CLOCK)}</div>
            <p>{selectedTime}</p>
          </div>
        </div>
        <div className="review-column">
          <div className="review-item">
            <div className="icon">{useIcon(ICONS.USER)}</div>
            <p>{contactInfo.firstName} {contactInfo.lastName}</p>
          </div>
          <div className="review-item">
            <div className="icon">{useIcon(ICONS.PHONE)}</div>
            <p>{contactInfo.phoneNumber}</p>
          </div>
          <div className="review-item">
            <div className="icon">{useIcon(ICONS.EMAIL)}</div>
            <p>{contactInfo.email}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewStep;
