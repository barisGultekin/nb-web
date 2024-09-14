import React from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import "./TeacherCard.scss";

const TeacherCard = ({ teacher }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/teacher/${teacher._id}`);
  };

  return (
    <div className="teacher-card" onClick={handleCardClick}>
      <img
        className="img-container"
        src={teacher.image}
        alt={teacher.fullName}
      />

      <div className="teacher-info">
        <div className={`teacher-status ${teacher.status.toLowerCase()}`}>
          <span className="status-indicator"></span>
          {t(`teachers.${teacher.status.toLowerCase()}`)}
        </div>
        <h3>{teacher.fullName}</h3>
        <p>{t(`courses.${teacher.branch.toLowerCase()}`)}</p>
      </div>
    </div>
  );
};

export default TeacherCard;
