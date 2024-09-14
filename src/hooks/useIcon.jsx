import React from "react";
import { FaUnsplash } from "react-icons/fa6";

const useIcon = (iconName) => {
  const icon = iconName ? {}[iconName] : <FaUnsplash />;

  return icon;
};

export { useIcon };
