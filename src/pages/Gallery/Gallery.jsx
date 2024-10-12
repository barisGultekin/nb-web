import React, { useState } from "react";
import "./Gallery.scss";

import Lightbox from "yet-another-react-lightbox";
import Counter from "yet-another-react-lightbox/plugins/counter";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/counter.css";

import SkeletonLoader from "../../components/SkeletonLoader/SkeletonLoader";

import { gallery } from "./galleryData";

function Gallery() {
  const [index, setIndex] = useState(-1);

  const [loadingImages, setLoadingImages] = useState(
    Array(gallery.length).fill(true)
  );

  // TODO: REMOVE TIMEOUT IN PRODUCTION
  const handleImageLoad = (imageIndex) => {
    setTimeout(() => {
      setLoadingImages((prevState) => {
        const newLoadingState = [...prevState];
        newLoadingState[imageIndex] = false;
        return newLoadingState;
      });
    }, 1000); // simulated delay
  };

  const handleClickImage = (index) => {
    setIndex(index);
    console.log(index);
  };

  return (
    <div className="gallery">
      <h1>Gallery</h1>

      <div className="images-list">
        {gallery.map((image, index) => (
          <div key={index} className="gallery-image">
            {loadingImages[index] && <SkeletonLoader />}
            <img
              src={image.src}
              alt={image.data}
              loading="lazy" 
              onClick={() => {
                handleClickImage(index);
              }}
              onLoad={() => handleImageLoad(index)}
              style={{ display: loadingImages[index] ? "none" : "block" }}
            />
          </div>
        ))}
      </div>

      <Lightbox
        open={index >= 0}
        close={() => {
          setIndex(-1);
        }}
        index={index}
        slides={gallery}
        plugins={[Counter]}
        counter={{ container: { style: { top: "unset", bottom: 0 } } }}
      />
    </div>
  );
}

export default Gallery;
