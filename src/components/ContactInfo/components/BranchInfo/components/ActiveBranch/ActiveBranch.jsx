import React, { useState } from "react";

import "./ActiveBranch.scss";

import Button from "src/components/ui/Button/Button.jsx";
import GoogleMaps from "src/components/ContactInfo/components/BranchInfo/components/ActiveBranch/GoogleMaps.jsx";

import { ICONS, useIcon } from "src/hooks/useIcon.jsx";
import { BUTTON_PROPS } from "src/hooks/useNameMap.jsx";

const ActiveBranch = ({ branch, scrollToMeetingForm }) => {
    return (
        <div className="activeBranch">
            <GoogleMaps />
            <div className="branchInfo-wrapper">
                <div className="branchInfo">
                    <h1>{branch?.name}</h1>
                    <div className="address">
                        <div className="icon">{useIcon(ICONS.LOCATION)}</div>
                        <p>{branch?.address}</p>
                    </div>
                    <div className="phone">
                        <div className="icon">{useIcon(ICONS.PHONE)}</div>
                        <p>{branch?.phone}</p>
                    </div>
                </div>
                <Button
                    text="Book a Meeting"
                    variant={BUTTON_PROPS.VARIANT.PRIMARY}
                    onClick={scrollToMeetingForm}
                />
            </div>
        </div>
    );
};

export default ActiveBranch;
