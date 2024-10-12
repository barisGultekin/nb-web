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
          <h1>Lorem ipsum</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa
            mi. Aliquam in hen drerit urna. Pellen tesque om amet sapien
            fringilla, mattis ligula consectetur, ultrices mauris. Maecenas
            vitae mattis tellus.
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
          <Button text="View Gallery" variant={BUTTON_PROPS.VARIANT.SECONDARY} />
        </div>
      </div>
    </div>
  );
};

export default Header;
