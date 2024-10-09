import React, { useState, useEffect, useRef } from "react";
import "./Navbar.scss";

import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Button from "../ui/Button/Button";
import { useIcon, ICONS } from "../../hooks/useIcon";
import { BUTTON_PROPS } from "../../hooks/useNameMap";

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const currentLanguage = i18n.language || "en";

  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const [menuContent, setMenuContent] = useState("links");

  const menuRef = useRef(null);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    toggleMenu();
  };

  const handleMenuButtonClick = (buttonType) => {
    if (buttonType === menuContent) {
      toggleMenu();
    } else {
      setMenuContent(buttonType);
      if (!menuOpen) {
        toggleMenu();
      }
    }
  };

  // SCROLL EVENTS
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;

      // NAVBAR STYLE TOGGLE
      if (scrollTop > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // CLOSE MENU ON ANY SCROLL
      if (menuOpen) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [menuOpen]);

  // CLOSE MENU ON CLICK OUTSIDE
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuRef]);

  return (
    <div className={`navbar ${isScrolled ? "scrolled" : ""}`}>
      <NavLink to="/" className="logo">
        <img src="/assets/logo.svg" alt="Logo" />
      </NavLink>

      <div ref={menuRef} className="toolbar">
        <div className="buttons">
          <Button
            variant={BUTTON_PROPS.VARIANT.SECONDARY}
            type={BUTTON_PROPS.TYPE.ICON_TEXT}
            color={BUTTON_PROPS.COLOR.ACCENT}
            icon={useIcon(ICONS.LANGUAGE)}
            text={currentLanguage.toUpperCase()}
            onClick={() => handleMenuButtonClick("languages")}
          />
          <Button
            variant={BUTTON_PROPS.VARIANT.SECONDARY}
            type={BUTTON_PROPS.TYPE.ICON}
            icon={useIcon(ICONS.MENU)}
            onClick={() => handleMenuButtonClick("links")}
          />
        </div>

        <div className={`menu ${menuOpen ? "open" : ""}`}>
          {menuContent === "links" && (
            <div className="list">
              <div className="item">
                <NavLink
                  onClick={toggleMenu}
                  to="/"
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  {t("navbar.home")}
                </NavLink>
              </div>
              <div className="item">
                <NavLink
                  onClick={toggleMenu}
                  to="/courses"
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  {t("navbar.courses")}
                </NavLink>
              </div>
              <div className="item">
                <NavLink
                  onClick={toggleMenu}
                  to="/teachers"
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  {t("navbar.teachers")}
                </NavLink>
              </div>
              <div className="item">
                <NavLink
                  onClick={toggleMenu}
                  to="/contact"
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  {t("navbar.contact")}
                </NavLink>
              </div>
              <div className="item">
                <NavLink
                  onClick={toggleMenu}
                  to="/about"
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  {t("navbar.about")}
                </NavLink>
              </div>
              <NavLink to="/login" onClick={toggleMenu}>
                <Button
                  variant={BUTTON_PROPS.VARIANT.PRIMARY}
                  type={BUTTON_PROPS.TYPE.ICON_TEXT}
                  text="login"
                  icon={useIcon(ICONS.USER)}
                />
              </NavLink>
            </div>
          )}

          {menuContent === "languages" && (
            <div className="list">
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
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
