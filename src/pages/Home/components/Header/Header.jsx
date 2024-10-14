import React from "react";
import "./Header.scss";

import Button from "src/components/ui/Button/Button.jsx";
import { BUTTON_PROPS } from "../../../../hooks/useNameMap";

import ImageSlider from "./ImageSlider/ImageSlider";

// TODO: Add language support and content

const Header = () => {
  return (
    <div className="header">
      <div className="header-intro">
        <div className="content">
          <h1>Path to Success Starts Here</h1>
          <p>
            Unlock your potential with our engaging after-school
            programs. From academic support to creative exploration, we provide
            the tools and guidance to help them thrive in a fun, supportive
            environment. Success truly begins here!
          </p>
          <Button text="Book a Meeting" />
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
          <h1>Explore our space</h1>
          <Button
            text="View Gallery"
            variant={BUTTON_PROPS.VARIANT.SECONDARY}
          />
        </div>
      </div>
    </div>
  );
};

export default Header;
