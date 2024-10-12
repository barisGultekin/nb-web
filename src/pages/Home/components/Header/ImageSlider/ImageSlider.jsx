import React, { useState } from "react";
import "./ImageSlider.scss";

import { useIcon, ICONS } from "../../../../../hooks/useIcon";

import { gallery } from "../../../../Gallery/galleryData";

const ImageSlider = () => {
  const [imageIndex, setImageIndex] = useState(1);

  const carouselImages = gallery.slice(0, 5);

  return (
    <div className="image-slider">
      <img src={carouselImages[imageIndex].src} alt="illustration" />
      <div className="buttons">
        <button>{useIcon(ICONS.CHEVRON_LEFT)}</button>
        <button>{useIcon(ICONS.CHEVRON_RIGHT)}</button>
      </div>
    </div>
  );
};

export default ImageSlider;
