import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { T } from "../../hooks/useTranslationMap.js";
import { useIcon, ICONS } from "../../hooks/useIcon";

import "./FilterPanel.scss";

const SelectedFilter = ({
    handleToggle,
    selectedFilter,
    filterLabelPrefix,
    buttonIcon,
    isFiltersOpen,
    t,
}) => {
    const icon = buttonIcon
        ? useIcon(buttonIcon)
        : selectedFilter
            ? useIcon(selectedFilter.toLowerCase())
            : useIcon(ICONS.LIST);

    return (
        <div
            className={`filter-button selectedFilter active ${isFiltersOpen ? "filters-active" : ""}`}
            onClick={handleToggle}
        >
            <div className="selectedFilter-wrapper">
                <div className="selectedFilter-context">
                    <div className={`filter-icon ${selectedFilter}`}>{icon}</div>
                    <div className="filter-text">
                        {t(
                            `${filterLabelPrefix ? filterLabelPrefix + "." : ""}${selectedFilter || "viewAll"}`,
                        )}
                    </div>
                </div>
                <div className="selectedFilter-chevron">
                    {useIcon(ICONS.CHEVRON_DOWN)}
                </div>
            </div>
        </div>
    );
};

const FilterOption = ({
    selectedFilter,
    filter,
    onFilterClick,
    icon,
    filterLabelPrefix,
    setIsFiltersOpen,
    t,
}) => {
    const handleClick = () => {
        onFilterClick(filter);
        setIsFiltersOpen(false);
    };
    return (
        <div
            key={filter}
            className={`filter-button ${selectedFilter === filter.toLowerCase() ? "active" : ""
                }`}
            onClick={handleClick}
        >
            <div className={`filter-icon ${filter}`}>{icon}</div>
            <div className="filter-text">
                {t(`${filterLabelPrefix ? filterLabelPrefix + "." : ""}${filter}`)}
            </div>
        </div>
    );
};

const ShowAllSelector = ({
    onAllFiltersClick,
    selectedFilter,
    setIsFiltersOpen,
    t,
}) => {
    const handleClick = () => {
        onAllFiltersClick();
        setIsFiltersOpen(false);
    };
    return (
        <div
            className={`filter-button ${!selectedFilter ? "active" : ""}`}
            onClick={handleClick}
        >
            {useIcon(ICONS.LIST)}
            {t(T.UI.VIEWALL)}
        </div>
    );
};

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
    const [isFiltersOpen, setIsFiltersOpen] = useState(false);

    const handleToggle = () => {
        setIsFiltersOpen(!isFiltersOpen);
    };

    return (
        <div className="filter-panel">
            <SelectedFilter
                handleToggle={handleToggle}
                selectedFilter={selectedFilter}
                filterLabelPrefix={filterLabelPrefix}
                buttonIcon={buttonIcon}
                isFiltersOpen={isFiltersOpen}
                t={t}
            />
            <div className={`filters ${isFiltersOpen ? "active" : ""}`}>
                {showAllSelector && (
                    <ShowAllSelector
                        selectedFilter={selectedFilter}
                        onAllFiltersClick={onAllFiltersClick}
                        setIsFiltersOpen={setIsFiltersOpen}
                        t={t}
                    />
                )}
                {filters.map((filter) => {
                    let icon = buttonIcon
                        ? useIcon(buttonIcon)
                        : useIcon(filter.toLowerCase());

                    return (
                        <FilterOption
                            key={filter}
                            selectedFilter={selectedFilter}
                            filter={filter}
                            onFilterClick={onFilterClick}
                            icon={icon}
                            filterLabelPrefix={filterLabelPrefix}
                            setIsFiltersOpen={setIsFiltersOpen}
                            t={t}
                        />
                    );
                })}
            </div>
        </div>
    );
};

export default FilterPanel;
