import React from "react";
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import "./Teachers.scss";

import { useTranslation } from "react-i18next";

import { teachers } from "../../mockData";
import TeacherCard from "../../components/TeacherCard/TeacherCard";
import FilterPanel from "../../components/FilterPanel/FilterPanel";

const availableCourses = ["math", "biology", "physics", "chemistry"];

function Teachers() {
  const { t } = useTranslation();
  const { selectedBranch } = useParams();
  const navigate = useNavigate();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const toggleFilters = () => {
    setFiltersOpen(!filtersOpen);
  };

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
    setFiltersOpen(!filtersOpen);
  };

  // Reset filter to all items
  const handleAllFiltersClick = () => {
    navigate("/teachers");
    setFiltersOpen(!filtersOpen);
  };

  return (
    <div className="teachers-page">
      <div className="course-selector" onClick={toggleFilters}>
        - {selectedBranch}
      </div>

      <div className={`filter-section ${filtersOpen ? "open" : ""}`}>
        <FilterPanel
          filters={availableCourses}
          selectedFilter={selectedBranch}
          onFilterClick={handleFilterClick}
          onAllFiltersClick={handleAllFiltersClick}
          filterLabelPrefix="courses"
                    showAllSelector={true}
        />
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
