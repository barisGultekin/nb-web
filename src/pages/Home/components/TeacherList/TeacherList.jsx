import React from "react";
import "./TeacherList.scss";

import { useNavigate } from "react-router-dom";

import Button from "src/components/ui/Button/Button.jsx";
import TeacherCard from "src/components/TeacherCard/TeacherCard.jsx";

import { teachers } from "src/mockData.js";

// TODO: Add i18n language support

const TeacherList = () => {
  const navigate = useNavigate();

  return (
    <div className="teacher-list">
      <div className="header">
        <div className="wrapper">
          <h1>Our Team</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa
            mi. Aliquam in hendrerit urna
          </p>
        </div>
        <div className="button-top">
          <Button
            text={"Make An Appointment"}
            onClick={() => {
              navigate("/teachers");
            }}
          />
        </div>
      </div>
      <div className="teachers-grid">
        {/*TODO: Check edge cases when API is implemented*/}
        {teachers.slice(0, 5).map((teacher) => (
          <TeacherCard key={teacher._id} teacher={teacher} />
        ))}
      </div>
      <div className="button-bottom">
        <Button
          text={"Make An Appointment"}
          onClick={() => {
            navigate("/teachers");
          }}
        />
      </div>
    </div>
  );
};

export default TeacherList;
