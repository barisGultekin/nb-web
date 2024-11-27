import React from "react";
import "./CourseCard.scss";

import Tag from "../ui/Tag/Tag";

import { useTranslation } from "react-i18next";
import { T } from "../../hooks/useTranslationMap";

const CourseCard = ({ course }) => {
  const { t } = useTranslation();

  const courseLevelKey = course.level.toUpperCase();
  const courseLevelText = T.LEVELS[courseLevelKey];

  return (
    <div className="course-card">
      <div className="course-info">
        <div className={`field-bar ${course.field}`} />
        <div className="content">
          <h2>{t(T.COURSES[course.id].TITLE)}</h2>
          <p>{t(T.COURSES[course.id].DESCRIPTION)}</p>
        </div>
      </div>
      <Tag text={t(courseLevelText)} color={course.level} />
    </div>
  );
};

export default CourseCard;