import React, { useEffect, useState } from "react";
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
    } else {
      setImageIndex(imageIndex + 1);
    }
  };

  const handlePrevImage = () => {
    if (imageIndex === 0) {
      setImageIndex(carouselImages.length - 1);
    } else {
      setImageIndex(imageIndex - 1);
    }
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      handleNextImage();
    }, 3000);

    return () => clearInterval(intervalId);
  }, [imageIndex]);

  return (
    <div className="image-slider">
      <div className="slides">
        {carouselImages.map((img) => (
          <img
            key={img.src}
            src={img.src}
            style={{ translate: `${-100 * imageIndex}%` }}
            alt={img.title}
          />
        ))}
      </div>
      <div className="buttons">
        <button onClick={handlePrevImage} aria-label="View Previous Image">
          {useIcon(ICONS.CHEVRON_LEFT)}
        </button>
        <div className="indicators">
          {carouselImages.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setImageIndex(index);
              }}
              className={index === imageIndex ? "active" : ""}
              aria-label={`Go to Image: ${index + 1}`}
            ></button>
          ))}
        </div>
        <button onClick={handleNextImage} aria-label="View Next Image">
          {useIcon(ICONS.CHEVRON_RIGHT)}
        </button>
      </div>
    </div>
  );
};

export default ImageSlider;
