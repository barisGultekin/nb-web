import React, { useState } from "react";
import "./Courses.scss";

import { useNavigate, useParams } from "react-router-dom";

import CourseCard from "../../components/CourseCard/CourseCard";
import FilterPanel from "../../components/FilterPanel/FilterPanel";

import courseData from "./courseData";

const availableCourses = ["math", "biology", "physics", "chemistry"];

function Courses() {
  const { selectedBranch } = useParams();

  const navigate = useNavigate();

  // Filter courses by branch if a branch is selected
  const filteredCourses = selectedBranch
    ? courseData.filter(
        (course) => course.field.toLowerCase() === selectedBranch.toLowerCase()
      )
    : courseData;

  // Handle filter click
  const handleFilterClick = (branch) => {
    if (selectedBranch === branch.toLowerCase()) {
      navigate("/courses");
    } else {
      navigate(`/courses/${branch.toLowerCase()}`);
    }
  };

  // Reset filter to all items
  const handleAllFiltersClick = () => {
    navigate("/courses");
  };

  return (
    <div className="courses-page">
      <div className="filter-section">
        <FilterPanel
          filters={availableCourses}
          selectedFilter={selectedBranch}
          onFilterClick={handleFilterClick}
          onAllFiltersClick={handleAllFiltersClick}
          showAllSelector={true}
          filterLabelPrefix={"courseCategories"}
        />
      </div>

      <div className="courses-list">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))
        ) : (
          <p>no courses</p>
        )}
      </div>
    </div>
  );
}

export default Courses;
