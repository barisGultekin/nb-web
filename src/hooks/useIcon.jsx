import React from "react";
import { FaLeaf, FaAtom, FaFlask, FaUnsplash, FaListUl } from "react-icons/fa6"; // Add more icons as needed
import { TbMath } from "react-icons/tb";

const iconMap = {
  math: <TbMath />,
  biology: <FaLeaf />,
  chemistry: <FaFlask />,
  physics: <FaAtom />,
  list: <FaListUl />,
  default: <FaUnsplash />, // Fallback icon
};

const useIcon = (iconName) => {
  const icon = iconMap[iconName] || iconMap.default;
  return icon;
};

export { useIcon };