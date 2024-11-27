import React from "react";

import "./BranchSelector.scss";

import FilterPanel from "src/components/FilterPanel/FilterPanel.jsx";

import { branches } from "../../../../../tempData/branches";
import { ICONS } from "src/hooks/useIcon.jsx";

const BranchSelector = ({ selectedBranch, handleFilterClick }) => {
    const filterNames = branches.map((branch) => branch.name);

    return (
        <div className="branchSelector">
            <FilterPanel
                filters={filterNames}
                selectedFilter={selectedBranch?.name || ""}
                buttonIcon={ICONS.LOCATION}
                onFilterClick={handleFilterClick}
            />
        </div>
    );
};

export default BranchSelector;
