import React, { useState } from "react";
import "./Navbar.scss";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../ui/LanguageSwitcher/LanguageSwitcher";

const Navbar = () => {
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <div className="navbar">
      <div className="logo">
        <img src="/assets/logo.svg" alt="Logo" />
      </div>

      <div className="hb" onClick={toggleMenu}>
        hb
      </div>

      <div className={`menu ${menuOpen ? "open" : ""}`}>
        <ul className="links">
          <li>
            <NavLink onClick={toggleMenu} to="/" className={({ isActive }) => (isActive ? "active" : "")}>
              {t("navbar.home")}
            </NavLink>
          </li>
          <li>
            <NavLink onClick={toggleMenu} to="/courses" className={({ isActive }) => (isActive ? "active" : "")}>
              {t("navbar.courses")}
            </NavLink>
          </li>
          <li>
            <NavLink onClick={toggleMenu} to="/teachers" className={({ isActive }) => (isActive ? "active" : "")}>
              {t("navbar.teachers")}
            </NavLink>
          </li>
          <li>
            <NavLink onClick={toggleMenu} to="/contact" className={({ isActive }) => (isActive ? "active" : "")}>
              {t("navbar.contact")}
            </NavLink>
          </li>
          <li>
            <NavLink onClick={toggleMenu} to="/about" className={({ isActive }) => (isActive ? "active" : "")}>
              {t("navbar.about")}
            </NavLink>
          </li>
        </ul>

        <div className="toolbar">
          <LanguageSwitcher />
        </div>
      </div>
    </div>
  );
};

export default Navbar;