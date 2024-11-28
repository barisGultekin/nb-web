import React, { useState, useEffect, useRef } from "react";
import "./Navbar.scss";

import { NavLink } from "react-router-dom";
import { scrollToTop } from "src/hooks/useScroll.js";

import { useTranslation } from "react-i18next";
import { T } from "../../hooks/useTranslationMap";

import Button from "../ui/Button/Button";
import { useIcon, ICONS } from "../../hooks/useIcon";
import { BUTTON_PROPS } from "../../hooks/useNameMap";

import getImageUrl from "../../utils/getImgUrl";

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const currentLanguage = i18n.language || "en";

  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const [menuContent, setMenuContent] = useState(null);

  const menuRef = useRef(null);

  const navItems = [
    { path: "/", label: t(T.NAVBAR.HOME) },
    { path: "/gallery", label: t(T.NAVBAR.GALLERY) },
    { path: "/support", label: t(T.NAVBAR.SUPPORT) },
    { path: "/courses", label: t(T.NAVBAR.COURSES) },
    { path: "/teachers", label: t(T.NAVBAR.TEACHERS) },
    { path: "/contact", label: t(T.NAVBAR.CONTACT) },
    { path: "/about", label: t(T.NAVBAR.ABOUT) },
  ];

  const languages = [
    { code: "en", label: t(T.UI.LANGUAGES.EN) },
    { code: "tr", label: t(T.UI.LANGUAGES.TR) },
    { code: "de", label: t(T.UI.LANGUAGES.DE) },
  ];

  const toggleMenu = () => {
    if (menuOpen) {
      setMenuContent(null);
    }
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
    let timer = null;

    const handleScroll = () => {
      clearTimeout(timer);

      timer = setTimeout(() => {
        const scrollTop = window.scrollY;

        // CHANGE NAVBAR STYLE AFTER SCROLLED PAST A POINT
        if (scrollTop > 60) {
          setIsScrolled(true);
        }
        if (scrollTop < 20) {
          setIsScrolled(false);
        }

        // CLOSE MENU IF ANY SCROLL OCCURS
        if (menuOpen) {
          setMenuOpen(false);
        }
      }, 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [menuOpen]);

  // CLOSE MENU ON CLICK OUTSIDE
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
        setMenuContent(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuRef]);

  return (
    <div className={`navbar ${isScrolled ? "scrolled" : ""}`}>
      <NavLink to="/" className="logo" onClick={scrollToTop}>
        <img src={getImageUrl("logo/main.svg")} alt={t(T.UI.LOGO_ALT)} />
      </NavLink>

      <div className="contact-banner">
        {useIcon(ICONS.PHONE)}
        <p>
          {t(T.NAVBAR.CALL_TEXT)} <b>+49 03214 93023</b>
        </p>
      </div>

      <div ref={menuRef} className="toolbar">
        <div className="buttons">
          <Button
            variant={
              menuContent === "languages"
                ? BUTTON_PROPS.VARIANT.PRIMARY
                : BUTTON_PROPS.VARIANT.SECONDARY
            }
            type={BUTTON_PROPS.TYPE.ICON_TEXT}
            color={BUTTON_PROPS.COLOR.ACCENT}
            icon={useIcon(ICONS.LANGUAGE)}
            text={currentLanguage.toUpperCase()}
            onClick={() => handleMenuButtonClick("languages")}
          />
          <Button
            variant={
              menuContent === "links"
                ? BUTTON_PROPS.VARIANT.PRIMARY
                : BUTTON_PROPS.VARIANT.SECONDARY
            }
            type={BUTTON_PROPS.TYPE.ICON}
            icon={useIcon(ICONS.MENU)}
            onClick={() => handleMenuButtonClick("links")}
          />
        </div>

        <div
          className={`menu ${menuOpen ? "open" : ""} ${
            isScrolled ? "scrolled" : ""
          }`}
        >
          {menuContent === "links" && (
            <div className="links">
              <div className="list">
                {navItems.map((item) => (
                  <div className="item" key={item.path}>
                    <NavLink
                      onClick={toggleMenu}
                      to={item.path}
                      className={({ isActive }) =>
                        `item-link ${isActive ? "active" : ""}`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </div>
                ))}
                <NavLink
                  to="/login"
                  onClick={toggleMenu}
                  className="login-button"
                >
                  <Button
                    variant={BUTTON_PROPS.VARIANT.PRIMARY}
                    type={BUTTON_PROPS.TYPE.ICON_TEXT}
                    text={t(T.UI.LOGIN)}
                    icon={useIcon(ICONS.USER)}
                  />
                </NavLink>
              </div>
            </div>
          )}

          {menuContent === "languages" && (
            <div className="list">
              {languages.map((lang) => (
                <a
                  key={lang.code}
                  className={`item-link ${
                    currentLanguage === lang.code ? "active-language" : ""
                  }`}
                  onClick={() => changeLanguage(lang.code)}
                >
                  {lang.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;