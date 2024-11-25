import React, { useState } from "react";

import "./BranchInfo.scss";

import BranchSelector from "./components/BranchSelector.jsx";
import ActiveBranch from "./components/ActiveBranch/ActiveBranch.jsx";
import UpcomingBranch from "./components/UpcomingBranch.jsx";

import { branches } from "../../../../tempData/branches.js";

const BranchInfo = ({ scrollToMeetingForm }) => {
    const [selectedBranch, setSelectedBranch] = useState(branches.Waller);

    console.log("selected branch:", selectedBranch);

    const handleFilterClick = (filter) => {
        const branch = Object.values(branches).find((branch) => branch.name === filter);
        if (branch) {
            setSelectedBranch(branch);
        }
    };

    return (
        <div className="branches">
            <BranchSelector
                selectedBranch={selectedBranch}
                handleFilterClick={handleFilterClick}
            />
            {selectedBranch.open ? (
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
