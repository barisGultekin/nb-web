import React from "react";
import "./Teachers.scss";

import { useTranslation } from "react-i18next";
import { useParams, useNavigate } from "react-router-dom";

import { teachers } from "../../mockData";
import TeacherCard from "../../components/TeacherCard/TeacherCard";

const availableBranches = ["math", "biology", "physics", "chemistry"];

function Teachers() {
  const { t } = useTranslation();
  const { selectedBranch } = useParams();
  const navigate = useNavigate();

  // Filter teachers by branch if a branch is selected
  const filteredTeachers = selectedBranch
    ? teachers.filter(
        (teacher) =>
          teacher.branch.toLowerCase() === selectedBranch.toLowerCase()
      )
    : teachers;

  // Handle branch click
  const handleBranchClick = (branch) => {
    if (selectedBranch === branch.toLowerCase()) {
      navigate("/teachers");
    } else {
      navigate(`/teachers/${branch.toLowerCase()}`);
    }
  };

  // Reset filter to all branches
  const handleAllBranchesClick = () => {
    navigate("/teachers");
  };

  return (
    <div className="teachers-page">
      <div className="filter-panel">
        <ul>
          {/* Button for all branches */}
          <li>
            <button
              className={!selectedBranch ? "active" : ""}
              onClick={handleAllBranchesClick}
            >
              {t("ui.viewAll")}
            </button>
          </li>
          {/* Buttons for each branch */}
          {availableBranches.map((branch) => (
            <li key={branch}>
              <button
                className={selectedBranch === branch.toLowerCase() ? "active" : ""}
                onClick={() => handleBranchClick(branch)}
              >
                {t(`courses.${branch}`)}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Display the list of filtered teachers */}
      <div className="teachers-list">
        {filteredTeachers.length > 0 ? (
          filteredTeachers.map((teacher) => (
            <TeacherCard key={teacher._id} teacher={teacher} />
          ))
        ) : (
          <p>{t("teachers.noTeachersAvailable")}</p>
        )}
      </div>
    </div>
  );
}

export default Teachers;