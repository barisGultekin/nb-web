import React from "react";

import "./BranchSelector.scss";

import FilterPanel from "src/components/FilterPanel/FilterPanel.jsx";

import { branches } from "../../../mockData.js";
import { ICONS } from "src/hooks/useIcon.jsx";

const BranchSelector = ({ selectedBranch, handleFilterClick }) => {
    const filterNames = branches.map((branch) => branch.name.toLowerCase());

    return (
        <div className="branchSelector">
            <FilterPanel
                filters={filterNames}
                buttonIcon={ICONS.LOCATION}
                onFilterClick={handleFilterClick}
                selectedFilter={selectedBranch?.name?.toLowerCase() || ""}
                filterLabelPrefix="branch"
            />
        </div>
    );
};

export default BranchSelector;
