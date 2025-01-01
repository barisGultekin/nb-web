import React from "react";
import "./TeacherList.scss";

import { useNavigate } from "react-router-dom";

import Button from "src/components/ui/Button/Button.jsx";
import TeacherCard from "src/components/TeacherCard/TeacherCard.jsx";

import { teachers } from "src/tempData/teachers.js";

import { useTranslation } from "react-i18next";
import { T } from "../../../../hooks/useTranslationMap";

const TeacherList = () => {
  const navigate = useNavigate();

  const { t } = useTranslation();

  return (
    <div className="teacher-list">
      <div className="header">
        <div className="wrapper">
          <h1>{t(T.HOME.TEACHERS_LIST.TITLE)}</h1>
          <p>
          {t(T.HOME.TEACHERS_LIST.DESCRIPTION)}
          </p>
        </div>
        <div className="button-top">
          <Button
            text={t(T.HOME.TEACHERS_LIST.TEACHER_BUTTON)}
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
          text={t(T.HOME.TEACHERS_LIST.TEACHER_BUTTON)}
          onClick={() => {
            navigate("/teachers");
          }}
        />
      </div>
    </div>
  );
};

export default TeacherList;
