import React from "react";
import "./LocationSelector.scss";

import SelectInput from "../../../ui/SelectInput/SelectInput";
import ContactInfoFormBasic from "src/components/ContactInfoFormBasic/ContactInfoFormBasic.jsx";

const LocationSelector = ({
    mockData,
    location,
    setLocation,
    branchData,
    contactInfo,
    handleContactInfoChange,
    formErrors,
}) => {
    return (
        <div className="location step">
            <div className="location-selector">
                <p>Select a location</p>
                <SelectInput
                    value={location}
                    onChange={(selectedValue) => {
                        setLocation(selectedValue);
                    }}
                    options={Object.keys(mockData.branches).map((branch) => ({
                        value: branch,
                        label: branch,
                    }))}
                    placeholder="Choose a location"
                />
                {branchData && !branchData.open && (
                    <div className="info-box">
                        <h2>Coming Soon!</h2>
                        <p>
                            {location} branch is not open yet. Please leave your information
                            to be notified when it opens!
                        </p>
                    </div>
                )}
            </div>

            <div className="location-content">
                {branchData && !branchData.open && (
                    <ContactInfoFormBasic
                        formData={contactInfo}
                        handleFormDataChange={handleContactInfoChange}
                        formErrors={formErrors}
                    />
                )}

                {branchData && branchData.open && (
                    <div className="branch-preview">
                        <div className="preview-content">
                            <h2>{location} Branch</h2>
                            <p>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et
                                massa mi. Aliquam in hen drerit urna.
                            </p>
                        </div>
                        <div className="preview-contact">
                            <div className="pp">
                                <img src="assets/mock/teacherPics/merve_kaya.jpg" alt="rep" />
                            </div>
                            <h3>Merve Kaya</h3>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default LocationSelector;
