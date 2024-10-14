import React from "react";
import "./CourseCard.scss";

import Tag from "../ui/Tag/Tag";

const CourseCard = ({ course }) => {
  return (
    <div className="course-card">
      <div className="course-info">
        <div className={`field-bar ${course.field}`}/>
        <div className="content">
          <h2>{course.title}</h2>
          <p>{course.description}</p>
        </div>
      </div>
      <Tag text={course.level} color={course.level} />
    </div>
  );
};

export default CourseCard;
