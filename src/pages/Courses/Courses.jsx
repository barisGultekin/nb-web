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

  const [filtersOpen, setFiltersOpen] = useState(false);

  const toggleFilters = () => {
    setFiltersOpen(!filtersOpen);
  };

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
    setFiltersOpen(!filtersOpen);
  };

  // Reset filter to all items
  const handleAllFiltersClick = () => {
    navigate("/courses");
    setFiltersOpen(!filtersOpen);
  };

  return (
    <div className="courses-page">
      <div className="filter-toggle" onClick={toggleFilters}>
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

      <div className="courses-list">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <CourseCard key={course.name} course={course} />
          ))
        ) : (
          <p>no courses</p>
        )}
      </div>
    </div>
  );
}

export default Courses;
