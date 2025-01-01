import React from "react";

import {
    FaEnvelope,
    FaLock,
    FaLeaf,
    FaAtom,
    FaFlask,
    FaUnsplash,
    FaListUl,
    FaLocationDot,
    FaRegCalendar,
    FaRegClock,
    FaUser,
    FaPhone,
    FaRegEnvelope,
    FaInstagram,
    FaLinkedinIn,
    FaTiktok,
    FaChevronLeft,
    FaChevronRight,
    FaChevronDown,
} from "react-icons/fa6";
import { TbMath } from "react-icons/tb";
import { FaSearch } from "react-icons/fa";
import { MdLanguage } from "react-icons/md";
import { IoMenu } from "react-icons/io5";


const iconMap = {
    search: <FaSearch />,
    email: <FaEnvelope />,
    email_outlined: <FaRegEnvelope />,
    password: <FaLock />,
    math: <TbMath />, biology: <FaLeaf />,
    chemistry: <FaFlask />,
    physics: <FaAtom />,
    list: <FaListUl />,
    location: <FaLocationDot />,
    calendar: <FaRegCalendar />,
    clock: <FaRegClock />,
    user: <FaUser />,
    phone: <FaPhone />,
    language: <MdLanguage />,
    instagram: <FaInstagram />,
    linkedin: <FaLinkedinIn />,
    tiktok: <FaTiktok />,
    menu: <IoMenu />,
    chevronLeft: <FaChevronLeft />,
    chevronRight: <FaChevronRight />,
    chevronDown: <FaChevronDown />,
    default: <FaUnsplash />, // Fallback icon
};

const ICONS = {
    SEARCH: "search",
    EMAIL: "email",
    EMAIL_OUTLINED: "email_outlined",
    PASSWORD: "password",
    MATH: "math",
    BIOLOGY: "biology",
    CHEMISTRY: "chemistry",
    PHYSICS: "physics",
    LIST: "list",
    LOCATION: "location",
    CALENDAR: "calendar",
    CLOCK: "clock",
    USER: "user",
    PHONE: "phone",
    LANGUAGE: "language",
    INSTAGRAM: "instagram",
    LINKEDIN: "linkedin",
    TIKTOK: "tiktok",
    MENU: "menu",
    CHEVRON_LEFT: "chevronLeft",
    CHEVRON_RIGHT: "chevronRight",
    CHEVRON_DOWN: "chevronDown",
    DEFAULT: "default",
};

const useIcon = (iconName) => {
    const icon = iconMap[iconName] || iconMap.default;
    return icon;
};

export { useIcon, ICONS };
