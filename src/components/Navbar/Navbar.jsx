import React from "react";
import "./Navbar.scss";

import { NavLink, useNavigate } from "react-router-dom";

import { useTranslation } from "react-i18next";

// TODO: Update language for content
// TODO: Create toolbar with components

const Navbar = () => {

  const { t } = useTranslation();

  return (
    <div className="navbar">
      <div className="logo">
        <img src="/assets/logo.svg" alt="" />
      </div>

      <ul className="links">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {t("navbar.home")}
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/courses"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {t("navbar.courses")}
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/teachers"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {t("navbar.teachers")}
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/contact"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {t("navbar.contact")}
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {t("navbar.about")}
          </NavLink>
        </li>
      </ul>

      <div className="toolbar">toolbar</div>
    </div>
  );
};

export default Navbar;
