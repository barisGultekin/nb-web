import React, { useState } from "react";

import "./ActiveBranch.scss";

import Button from "src/components/ui/Button/Button.jsx";

import { ICONS, useIcon } from "src/hooks/useIcon.jsx";
import { BUTTON_PROPS } from "src/hooks/useNameMap.jsx";

import { APIProvider, Map, AdvancedMarker } from "@vis.gl/react-google-maps";

const GoogleMaps = () => {
    const [isLoaded, setIsLoaded] = useState(false);
    const NHB_HQ_COORDIANTES = { lat: 53.0966578, lng: 8.7902718 };

    return (
        <APIProvider
            apiKey={process.env.GOOGLE_MAPS_API_KEY}
            onLoad={() => {
                console.log("Maps API is loaded", google.maps);
                setIsLoaded(true);
            }}
        >
            <div className="googleMaps">
                {isLoaded && (
                    <Map
                        mapId={process.env.GOOGLE_MAPS_MAP_ID}
                        defaultZoom={16}
                        defaultCenter={NHB_HQ_COORDIANTES}
                        mapTypeControl={false}
                        fullscreenControl={false}
                    >
                        <AdvancedMarker
                            position={NHB_HQ_COORDIANTES}
                            title={"Nachhilfe Bosphorus"}
                        ></AdvancedMarker>
                    </Map>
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
