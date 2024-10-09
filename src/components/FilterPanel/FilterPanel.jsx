import React from "react";
import { useTranslation } from "react-i18next";
import { T } from "../../hooks/useTranslationMap.js";
import { useIcon, ICONS } from "../../hooks/useIcon";

import "./FilterPanel.scss";

const FilterPanel = ({
    filters,
    selectedFilter,
    onFilterClick,
    onAllFiltersClick,
    filterLabelPrefix,
    showAllSelector,
    buttonIcon,
}) => {
    const { t } = useTranslation();

    return (
        <div className="filter-panel">
            { showAllSelector && (
            <div
                className={`filter-button ${!selectedFilter ? "active" : ""}`}
                onClick={onAllFiltersClick}
            >
                {useIcon(ICONS.LIST)}
                {t(T.UI.VIEWALL)}
            </div>) }

            {filters.map((filter) => {
                const icon = buttonIcon ? useIcon(buttonIcon) : useIcon(filter.toLowerCase());

                return (
                    <div
                        key={filter}
                        className={`filter-button ${
                            selectedFilter === filter.toLowerCase()
                                ? "active"
                                : ""
                        }`}
                        onClick={() => onFilterClick(filter)}
                    >
                        <div className={`filter-icon ${filter}`}>{icon}</div>
                        <div className="filter-text">
                            {t(`${filterLabelPrefix ? filterLabelPrefix + "." : ""}${filter}`)}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default FilterPanel;
