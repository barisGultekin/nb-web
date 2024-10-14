import React, { useState } from "react";

import "./BranchInfo.scss";

import BranchSelector from "./components/BranchSelector.jsx";
import ActiveBranch from "./components/ActiveBranch/ActiveBranch.jsx";
import UpcomingBranch from "./components/UpcomingBranch.jsx";

import { branches } from "../../mockData.js";

const BranchInfo = ({ scrollToMeetingForm }) => {
    const [selectedBranch, setSelectedBranch] = useState(branches[0]);

    const handleFilterClick = (filter) => {
        setSelectedBranch(
            branches.find((branch) => branch.name.toLowerCase() === filter),
        );
    };

    return (
        <div className="branches">
            <BranchSelector
                selectedBranch={selectedBranch}
                handleFilterClick={handleFilterClick}
            />
            {selectedBranch.active ? (
                <ActiveBranch
                    branch={selectedBranch}
                    scrollToMeetingForm={scrollToMeetingForm}
                />
            ) : (
                <UpcomingBranch branch={selectedBranch} />
            )}
        </div>
    );
};

export default BranchInfo;
