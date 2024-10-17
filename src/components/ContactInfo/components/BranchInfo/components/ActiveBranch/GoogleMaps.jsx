import React, { useState } from "react";
import { APIProvider, Map, AdvancedMarker } from "@vis.gl/react-google-maps";

import "./GoogleMaps.scss";

// TODO: Other branches interactivity

const GoogleMaps = () => {
    const [isLoaded, setIsLoaded] = useState(false);
    const NHB_HQ_COORDIANTES = { lat: 53.0966578, lng: 8.7902718 };

    return (
        <APIProvider
            apiKey={process.env.GOOGLE_MAPS_API_KEY}
            onLoad={() => {
                setIsLoaded(true); // Ensure Map is not rendered before API is initialized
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

export default GoogleMaps;
