import React from "react";
import "./Teachers.scss";

import { useTranslation } from "react-i18next";
import { useParams, useNavigate } from "react-router-dom";

import { teachers } from "../../mockData";

const availableBranches = ["math", "biology", "physics", "chemistry"]; // renamed to availableBranches

function Teachers() {
  const { t } = useTranslation();
  const { selectedBranch } = useParams(); // Renamed for clarity
  const navigate = useNavigate();

  // Filter teachers by branch if a branch is selected
  const filteredTeachers = selectedBranch
    ? teachers.filter(
        (teacher) =>
          teacher.branch.toLowerCase() === selectedBranch.toLowerCase() // Using branch from mockData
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
              {t("teachers.allBranches")}
            </button>
          </li>
          {/* Buttons for each branch */}
          {availableBranches.map((branch) => (
            <li key={branch}>
              <button
                className={selectedBranch === branch.toLowerCase() ? "active" : ""}
                onClick={() => handleBranchClick(branch)}
              >
                {t(`branches.${branch}`)} {/* Ensure branches are translated */}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Display the list of filtered teachers */}
      <div className="teachers-list">
        {filteredTeachers.length > 0 ? (
          filteredTeachers.map((teacher) => (
            <div key={teacher._id} className="teacher-card">
              <img
                className="teacher-pic"
                src={teacher.image}
                alt={teacher.fullName}
              />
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
          ))
        ) : (
          <p>{t("teachers.noTeachersAvailable")}</p>
        )}
      </div>
    </div>
  );
}

export default Teachers;