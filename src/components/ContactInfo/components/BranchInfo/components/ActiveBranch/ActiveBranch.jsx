import React, { useState } from "react";

import "./ActiveBranch.scss";

import Button from "src/components/ui/Button/Button.jsx";

import { ICONS, useIcon } from "src/hooks/useIcon.jsx";
import { BUTTON_PROPS } from "src/hooks/useNameMap.jsx";

import { APIProvider, Map } from "@vis.gl/react-google-maps";

const GoogleMaps = () => {
    const [isLoaded, setIsLoaded] = useState(false);
    const GOOGLE_MAPS_API_KEY = "lmaoyoureallythinkiwouldpushtherealapikey";

    return (
        <APIProvider
            apiKey={GOOGLE_MAPS_API_KEY}
            onLoad={() => {
                console.log("Maps API is loaded", google.maps);
                setIsLoaded(true);
            }}
        >
            <div className="googleMaps" style={{ height: "500px", width: "500px" }}>
                {isLoaded && (
                    <Map
                        defaultZoom={13}
                        defaultCenter={{ lat: -33.860664, lng: 151.208138 }}
                        onCameraChanged={(ev) =>
                            console.log(
                                "camera changed:",
                                ev.detail.center,
                                "zoom:",
                                ev.detail.zoom,
                            )
                        }
                    ></Map>
                )}
            </div>
        </APIProvider>
    );
};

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
