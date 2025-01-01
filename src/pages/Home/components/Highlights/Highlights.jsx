import React from 'react'
import './Highlights.scss'

import { useTranslation } from 'react-i18next'
import { T } from '../../../../hooks/useTranslationMap'

import getImageUrl from '../../../../utils/getImgUrl'

const Highlights = () => {
  const { t } = useTranslation()

  return (
    <div className="highlights">
      <div className="highlight-1 highlight-box">
        <div className="content">
          <h2>{t(T.HOME.HIGHLIGHTS.TITLE_1)}</h2>
          <p>{t(T.HOME.HIGHLIGHTS.DESCRIPTION_1)}</p>
        </div>
        <div className="image-lg">
          <img src={getImageUrl("site/students.webp")} alt="Students" />
        </div>
      </div>

      <div className="highlight-2 highlight-box">
        <div className="content">
          <h2>{t(T.HOME.HIGHLIGHTS.TITLE_2)}</h2>
          <p>{t(T.HOME.HIGHLIGHTS.DESCRIPTION_2)}</p>
        </div>
        <div className="image">
          <img src={getImageUrl("site/practice.webp")} alt="Practice" />
        </div>
      </div>

      <div className="highlight-3 highlight-box">
        <div className="content">
          <h2>{t(T.HOME.HIGHLIGHTS.TITLE_3)}</h2>
          <p>{t(T.HOME.HIGHLIGHTS.DESCRIPTION_3)}</p>
        </div>
        <div className="image">
          <img src={getImageUrl("site/tracking.webp")} alt="Tracking" />
        </div>
      </div>

      <div className="highlight-4 highlight-box">
        <div className="content">
          <h2>{t(T.HOME.HIGHLIGHTS.TITLE_4)}</h2>
          <p>{t(T.HOME.HIGHLIGHTS.DESCRIPTION_4)}</p>
        </div>
        <div className="image">
          <img src={getImageUrl("site/graduate.webp")} alt="Graduation" />
        </div>
      </div>

      <div className="highlight-5 highlight-box">
        <p>{t(T.HOME.HIGHLIGHTS.TITLE_5)}</p>
        <h3>{t(T.HOME.HIGHLIGHTS.DESCRIPTION_5)}</h3>
        <img
          src={getImageUrl("site/silhouette.svg")}
          alt="Nachhilfe Bosphorus"
        />
      </div>
    </div>
  )
}

export default Highlights
