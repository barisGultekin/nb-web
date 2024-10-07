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
    FaRegUser,
    FaPhone,
} from "react-icons/fa6";
import { TbMath } from "react-icons/tb";
import { FaSearch } from "react-icons/fa";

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
    user: <FaRegUser />,
    phone: <FaPhone />,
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
    DEFAULT: "default",
};

const useIcon = (iconName) => {
    const icon = iconMap[iconName] || iconMap.default;
    return icon;
};

export { useIcon, ICONS };