import React from "react";
import "./LanguageSwitcher.scss";

import { useTranslation } from "react-i18next";
import { MdLanguage } from "react-icons/md"; // TODO: Update icon source

import Button from "../Button/Button";
import { useIcon, ICONS } from "../../../hooks/useIcon";
import { BUTTON_PROPS } from "../../../hooks/useNameMap";

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const currentLanguage = i18n.language || "en"; // Get the current language if not set to english

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="language-switcher">
      <div className="language-display">
        <Button
          variant={BUTTON_PROPS.VARIANT.SECONDARY}
          type={BUTTON_PROPS.TYPE.ICON_TEXT}
          icon={useIcon(ICONS.LANGUAGE)}
          text={currentLanguage.toUpperCase()}
          color={BUTTON_PROPS.COLOR.ACCENT}
        />
      </div>

      <div className="language-dropdown">
        <div className="content">
          {/* Highlight the current language */}
          <a
            className={currentLanguage === "en" ? "active-language" : ""}
            onClick={() => changeLanguage("en")}
          >
            English
          </a>
          <a
            className={currentLanguage === "tr" ? "active-language" : ""}
            onClick={() => changeLanguage("tr")}
          >
            Türkçe
          </a>
          <a
            className={currentLanguage === "de" ? "active-language" : ""}
            onClick={() => changeLanguage("de")}
          >
            Deutsch
          </a>
        </div>
      </div>
    </div>
  );
};

export default LanguageSwitcher;
