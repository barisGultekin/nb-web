import React from "react";

import "./InfoBox.scss";

const InfoBox = ({ title, text }) => {
  return (
    <div className="info-box">
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
};

export default InfoBox;
