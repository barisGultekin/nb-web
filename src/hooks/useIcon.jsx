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
} from "react-icons/fa6";
import { TbMath } from "react-icons/tb";
import { FaSearch } from "react-icons/fa";
import { MdLanguage } from "react-icons/md";
import { IoMenu } from "react-icons/io5";


const iconMap = {
    search: <FaSearch />,
    email: <FaEnvelope />,
    password: <FaLock />,
    math: <TbMath />,
    biology: <FaLeaf />,
    chemistry: <FaFlask />,
    physics: <FaAtom />,
    list: <FaListUl />,
    location: <FaLocationDot />,
    calendar: <FaRegCalendar />,
    clock: <FaRegClock />,
    user: <FaUser />,
    phone: <FaPhone />,
    language: <MdLanguage />,
    menu: <IoMenu />,
    default: <FaUnsplash />, // Fallback icon
};

const ICONS = {
    SEARCH: "search",
    EMAIL: "email",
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
    MENU: "menu",
    DEFAULT: "default",
};

const useIcon = (iconName) => {
    const icon = iconMap[iconName] || iconMap.default;
    return icon;
};

export { useIcon, ICONS };