import React from "react";
import {
    FaEnvelope,
    FaLock,
    FaLeaf,
    FaAtom,
    FaFlask,
    FaUnsplash,
    FaListUl,
} from "react-icons/fa6"; // Add more icons as needed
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
    DEFAULT: "default",
};

const useIcon = (iconName) => {
    const icon = iconMap[iconName] || iconMap.default;
    return icon;
};

export { useIcon, ICONS };
