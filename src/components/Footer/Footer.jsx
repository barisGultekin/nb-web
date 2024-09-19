import React from "react";
import { useTranslation } from "react-i18next";
import { T } from "../../hooks/useTranslationMap";
import { NavLink } from "react-router-dom";

const Footer = () => {
    const { t } = useTranslation();

    return (
        <footer className="footer">
            <div className="footnote">
                <img src="/assets/logo.svg" alt="Logo" />
                <p>{t(T.FOOTER.DESCRIPTION)}</p>
            </div>
            <div className="company">
                <h1>{t(T.FOOTER.COMPANY.TITLE)}</h1>
                <div className="content">
                    <NavLink
                        to={"/"}
                        className={({ isActive }) => (isActive ? "active" : "")}
                    >
                        {t(T.FOOTER.COMPANY.HOME)}
                    </NavLink>
                    <NavLink
                        to={"/about"}
                        className={({ isActive }) => (isActive ? "active" : "")}
                    >
                        {t(T.FOOTER.COMPANY.ABOUTUS)}
                    </NavLink>
                    <NavLink
                        to={"/delivery"}
                        className={({ isActive }) => (isActive ? "active" : "")}
                    >
                        {t(T.FOOTER.COMPANY.DELIVERY)}
                    </NavLink>
                    <NavLink
                        to={"/privacy"}
                        className={({ isActive }) => (isActive ? "active" : "")}
                    >
                        {t(T.FOOTER.COMPANY.PRIVACY)}
                    </NavLink>
                </div>
            </div>
            <div className="getInTouch">
                <h1>{t(T.FOOTER.GETINTOUCH.TITLE)}</h1>
                <div className="content">
                    <p>{t(T.FOOTER.GETINTOUCH.ADDRESS)}</p>
                    <p>{t(T.FOOTER.GETINTOUCH.PHONE)}</p>
                    <p>{t(T.FOOTER.GETINTOUCH.EMAIL)}</p>
                </div>
            </div>
            <div className="copyright">
                <p>{t(T.FOOTER.COPYRIGHT)}</p>
            </div>
        </footer>
    );
};

export default Footer;
