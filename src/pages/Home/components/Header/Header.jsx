import React from "react";
import "./Header.scss";

import { useNavigate } from "react-router-dom";

import Button from "src/components/ui/Button/Button.jsx";
import { BUTTON_PROPS } from "../../../../hooks/useNameMap";

import ImageSlider from "./ImageSlider/ImageSlider";

// TODO: Add language support and content

const Header = ({ scrollToMeetingForm }) => {
  const navigate = useNavigate();

  return (
    <div className="header">
      <div className="header-intro">
        <div className="content">
          <h1>Path to Success Starts Here</h1>
          <p>
            Unlock your potential with our engaging after-school programs. From
            academic support to creative exploration.
          </p>
          <Button
            text="Book a Meeting"
            onClick={scrollToMeetingForm}
          />
        </div>
        <div className="illustration">
          <img src="assets/mock/introPics/thumbs.png" alt="illustration" />
        </div>
      </div>
      <div className="header-gallery">
        <div className="carousel">
          <ImageSlider />
        </div>
        <div className="content">
          <h2>Explore our space</h2>
          <Button
            text="View Gallery"
            variant={BUTTON_PROPS.VARIANT.SECONDARY}
            onClick={() => {
              navigate("/gallery");
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Header;
