import React from "react";

import "./ActiveBranch.scss";

import Button from "src/components/ui/Button/Button.jsx";

import { ICONS, useIcon } from "src/hooks/useIcon.jsx";
import { BUTTON_PROPS } from "src/hooks/useNameMap.jsx";

const ActiveBranch = ({ branch, scrollToMeetingForm }) => {
    return (
        <div className="activeBranch">
            <div className="googleMaps">
                <img
                    src="/assets/mock/contactUsPics/googleMapsSS.png"
                    alt="googleMaps"
                />
            </div>
            <div className="branchInfo-wrapper">
                <div className="branchInfo">
                    <h2>{branch?.name}</h2>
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
