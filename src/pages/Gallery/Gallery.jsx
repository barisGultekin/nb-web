import React, { useState } from 'react'
import './Gallery.scss'

import Lightbox from 'yet-another-react-lightbox'
import Counter from 'yet-another-react-lightbox/plugins/counter'
import 'yet-another-react-lightbox/styles.css'
import 'yet-another-react-lightbox/plugins/counter.css'

import SkeletonLoader from '../../components/SkeletonLoader/SkeletonLoader'

import { gallery } from './galleryData'

import { useTranslation } from 'react-i18next';
import { T } from '../../hooks/useTranslationMap'

function Gallery() {
  const { t } = useTranslation();

  const [index, setIndex] = useState(-1)

  const [loadingImages, setLoadingImages] = useState(
    Array(gallery.length).fill(true)
  )

  const handleImageLoad = (imageIndex) => {
    setLoadingImages((prevState) => {
      const newLoadingState = [...prevState]
      newLoadingState[imageIndex] = false
      return newLoadingState
    })
  }

  const handleClickImage = (index) => {
    setIndex(index)
  }

  return (
    <div className="gallery">
      <h1>{t(T.NAVBAR.GALLERY)}</h1>

      <div className="images-list">
        {gallery.map((image, index) => (
          <div key={index} className="gallery-image">
            {loadingImages[index] && <SkeletonLoader />}
            <img
              src={image.src}
              alt={image.title}
              loading="lazy"
              onClick={() => {
                handleClickImage(index)
              }}
              onLoad={() => handleImageLoad(index)}
              style={{ display: loadingImages[index] ? 'none' : 'block' }}
            />
          </div>
        ))}
      </div>

      <Lightbox
        open={index >= 0}
        close={() => {
          setIndex(-1)
        }}
        index={index}
        slides={gallery}
        plugins={[Counter]}
        counter={{ container: { style: { top: 'unset', bottom: 0 } } }}
      />
    </div>
  )
}

export default Gallery
