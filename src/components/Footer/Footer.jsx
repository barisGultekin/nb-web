import React from "react";

import { useTranslation } from "react-i18next";
import { T } from "../../hooks/useTranslationMap";

import { NavLink } from "react-router-dom";

import "./Footer.scss";

import getImageUrl from "../../utils/getImgUrl";

const Footer = () => {
    const { t } = useTranslation();

    return (
        <footer className="footer">
            <div className="wrapper">
                <div className="footnote">
                    <img src={getImageUrl("logo/mono_dark.svg")} alt="Logo" />
                    <p>{t(T.FOOTER.DESCRIPTION)}</p>
                </div>
                <div className="company">
                    <h2>{t(T.FOOTER.COMPANY.TITLE)}</h2>
                    <div className="links">
                        <NavLink to={"/"} className={"footer-link"}>
                            {t(T.FOOTER.COMPANY.HOME)}
                        </NavLink>
                        <NavLink to={"/about"} className={"footer-link"}>
                            {t(T.FOOTER.COMPANY.ABOUT_US)}
                        </NavLink>
                        <NavLink to={"/terms"} className={"footer-link"}>
                            {t(T.FOOTER.COMPANY.TERMS)}
                        </NavLink>
                        <NavLink to={"/privacy"} className={"footer-link"}>
                            {t(T.FOOTER.COMPANY.PRIVACY)}
                        </NavLink>
                    </div>
                </div>
                <div className="getInTouch">
                    <h2>{t(T.FOOTER.GET_IN_TOUCH.TITLE)}</h2>
                    <div className="content">
                        <p>{t(T.FOOTER.GET_IN_TOUCH.ADDRESS)}</p>
                        <p>{t(T.FOOTER.GET_IN_TOUCH.PHONE)}</p>
                        <p>{t(T.FOOTER.GET_IN_TOUCH.EMAIL)}</p>
                    </div>
                </div>
            </div>
            <div className="copyright">
                <p>{t(T.FOOTER.COPYRIGHT)}</p>
            </div>
        </footer>
    );
};

export default Footer;