import React from 'react';
import './Support.scss';

import { useTranslation } from 'react-i18next';
import { T } from '../../hooks/useTranslationMap';

import Footer from "../../components/Footer/Footer";

import getImageUrl from '../../utils/getImgUrl';

const Support = () => {
  const { t } = useTranslation()

  return (
    <div className="support-page">
      <div className="header">
        <h1>{t(T.SUPPORT.TITLE)}</h1>
        <p>{t(T.SUPPORT.DESCRIPTION)}</p>
      </div>
      <div className="content">
        <div className="content-box">
          <img src={getImageUrl("site/bremen.svg")} alt="Bremen Logo" />
          <h2>{t(T.SUPPORT.BREMEN_PASS.TITLE)}</h2>
          <p>{t(T.SUPPORT.BREMEN_PASS.DESCRIPTION)}</p>
        </div>
        <div className="content-box">
        <img src={getImageUrl("site/bundes.svg")} alt="BMFSFJ" />
          <h2>{t(T.SUPPORT.BUT.TITLE)}</h2>
          <p>{t(T.SUPPORT.BUT.DESCRIPTION)}</p>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Support
