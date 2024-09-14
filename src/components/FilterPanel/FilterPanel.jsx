import React from "react";
import { useTranslation } from "react-i18next";
import { useIcon } from "../../hooks/useIcon";

import "./FilterPanel.scss";

const FilterPanel = ({
  filters,
  selectedFilter,
  onFilterClick,
  onAllFiltersClick,
  filterLabelPrefix,
}) => {
  const { t } = useTranslation();

  return (
    <div className="filter-panel">
      <div
        className={`filter-button ${!selectedFilter ? "active" : ""}`}
        onClick={onAllFiltersClick}
      >
        {useIcon("list")}
        {t("ui.viewAll")}
      </div>

      {filters.map((filter) => {
        const icon = useIcon(filter.toLowerCase());

        return (
          <div
            key={filter}
            className={`filter-button ${
              selectedFilter === filter.toLowerCase() ? "active" : ""
            }`}
            onClick={() => onFilterClick(filter)}
          >
            <div className={`filter-icon ${filter}`}>
              {icon}
            </div>
            <div className="filter-text">
              {t(`${filterLabelPrefix}.${filter}`)}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default FilterPanel;
