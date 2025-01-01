import React from "react";
import "./Header.scss";

import { useNavigate } from "react-router-dom";

import Button from "src/components/ui/Button/Button.jsx";
import { BUTTON_PROPS } from "../../../../hooks/useNameMap";

import ImageSlider from "./ImageSlider/ImageSlider";

import { useTranslation } from "react-i18next";
import { T } from "../../../../hooks/useTranslationMap";

import getImageUrl from "../../../../utils/getImgUrl";

const Header = ({ scrollToMeetingForm }) => {
  const navigate = useNavigate();

  const { t } = useTranslation();

  console.log("imgURL: ",getImageUrl("test.png"));

  return (
    <div className="header">
      <div className="header-intro">
        <div className="content">
          <h1>{t(T.HOME.INTRO.TITLE)}</h1>
          <p>
          {t(T.HOME.INTRO.DESCRIPTION)}
          </p>
          <Button
            text={t(T.HOME.INTRO.CTA_BUTTON)}
            onClick={scrollToMeetingForm}
          />
        </div>
        <div className="illustration">
          <img src={getImageUrl("site/thumbs.webp")} alt="illustration" />
        </div>
      </div>
      <div className="header-gallery">
        <div className="carousel">
          <ImageSlider />
        </div>
        <div className="content">
          <h2>{t(T.HOME.INTRO.GALLERY_TITLE)}</h2>
          <Button
            text={t(T.HOME.INTRO.GALLERY_BUTTON)}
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
