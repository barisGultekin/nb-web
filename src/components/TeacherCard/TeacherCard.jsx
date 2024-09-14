import React from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import "./TeacherCard.scss"; // Assuming you have specific styling for the teacher card

const TeacherCard = ({ teacher }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/teacher/${teacher._id}`); // Navigate to the teacher's details page
  };

  return (
    <div className="teacher-card" onClick={handleCardClick}>
      <img className="teacher-pic" src={teacher.image} alt={teacher.fullName} />
      <h3>{teacher.fullName}</h3>
      <p>
        <strong>{t("teachers.branch")}:</strong> {teacher.branch}
      </p>
      <p>
        <strong>{t("teachers.degree")}:</strong> {teacher.degree}
      </p>
      <p>
        <strong>{t("teachers.about")}:</strong> {teacher.about}
      </p>
    </div>
  );
};

export default TeacherCard;