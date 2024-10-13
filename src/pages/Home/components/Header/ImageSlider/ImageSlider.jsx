import React, { useState } from "react";
import "./ImageSlider.scss";

import { useIcon, ICONS } from "../../../../../hooks/useIcon";

import { gallery } from "../../../../Gallery/galleryData";

const ImageSlider = () => {
  const [imageIndex, setImageIndex] = useState(0);

  const carouselImages = gallery.slice(0, 5);

  // BUTTON HANDLERS
  const handleNextImage = () => {
    if (imageIndex === carouselImages.length - 1) {
        setImageIndex(0);
    }
    else {
        setImageIndex(imageIndex + 1);
    }
  }

  const handlePrevImage = () => {
    if (imageIndex === 0) {
        setImageIndex(carouselImages.length - 1);
    }
    else {
        setImageIndex(imageIndex - 1);
    }
  }

  return (
    <div className="image-slider">
      <img src={carouselImages[imageIndex].src} alt="illustration" />
      <div className="buttons">
        <button onClick={handlePrevImage}>{useIcon(ICONS.CHEVRON_LEFT)}</button>
        <button onClick={handleNextImage}>{useIcon(ICONS.CHEVRON_RIGHT)}</button>
      </div>
    </div>
  );
};

export default ImageSlider;
