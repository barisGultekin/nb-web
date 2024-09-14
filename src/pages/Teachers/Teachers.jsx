import React from "react";
import "./Teachers.scss";
import { useTranslation } from "react-i18next";
import { useParams, useNavigate } from "react-router-dom";

import { teachers } from "../../mockData";
import TeacherCard from "../../components/TeacherCard/TeacherCard";
import FilterPanel from "../../components/FilterPanel/FilterPanel"; // Import the generic FilterPanel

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

  // Handle filter click
  const handleFilterClick = (branch) => {
    if (selectedBranch === branch.toLowerCase()) {
      navigate("/teachers");
    } else {
      navigate(`/teachers/${branch.toLowerCase()}`);
    }
  };

  // Reset filter to all items
  const handleAllFiltersClick = () => {
    navigate("/teachers");
  };

  return (
    <div className="teachers-page">
      {/* Use the generic FilterPanel component */}
      <FilterPanel
        filters={availableBranches}
        selectedFilter={selectedBranch}
        onFilterClick={handleFilterClick}
        onAllFiltersClick={handleAllFiltersClick}
        filterLabelPrefix="courses" // Customize based on the type of filter
      />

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