import React, { useState } from "react";

import "./ActiveBranch.scss";

import Button from "src/components/ui/Button/Button.jsx";
import GoogleMaps from "src/components/ContactInfo/components/BranchInfo/components/ActiveBranch/GoogleMaps.jsx";

import { ICONS, useIcon } from "src/hooks/useIcon.jsx";
import { BUTTON_PROPS } from "src/hooks/useNameMap.jsx";

import { useTranslation } from "react-i18next";
import { T } from "../../../../../../hooks/useTranslationMap";

const ActiveBranch = ({ branch, scrollToMeetingForm }) => {
    const { t } = useTranslation();

    return (
        <div className="activeBranch">
            <GoogleMaps />
            <div className="branchInfo-wrapper">
                <div className="branchInfo">
                    <h2>{branch?.name}</h2>
                    <div className="address">
                        <div className="icon">{useIcon(ICONS.LOCATION)}</div>
                        <p>{branch?.address}</p>
                    </div>
                    <div className="phone">
                        <div className="icon">{useIcon(ICONS.PHONE)}</div>
                        <p>{branch?.phoneNumber}</p>
                    </div>
                </div>
                <Button
                    text={t(T.UI.BOOK_MEETING_CTA)}
                    variant={BUTTON_PROPS.VARIANT.PRIMARY}
                    onClick={scrollToMeetingForm}
                />
            </div>
        </div>
    );
};

export default ActiveBranch;
