import React from "react";
import "./LocationSelector.scss";

import SelectInput from "../../../ui/SelectInput/SelectInput";
import ContactInfoFormBasic from "src/components/ContactInfoFormBasic/ContactInfoFormBasic.jsx";
import InfoBox from "src/components/ui/InfoBox/InfoBox.jsx";

import { useTranslation } from "react-i18next";
import { T } from "../../../../hooks/useTranslationMap";

const LocationSelector = ({
    branches,
    location,
    setLocation,
    branchData,
    contactInfo,
    handleContactInfoChange,
    formErrors,
}) => {

    const { t } = useTranslation();

    return (
        <div className="location step">
            <div className="location-selector">
                <p>{t(T.MEETING_FORM.SELECT_LOCATION)}</p>
                <SelectInput
                    value={location}
                    onChange={(selectedValue) => {
                        setLocation(selectedValue);
                    }}
                    options={Object.keys(branches).map((branch) => ({
                        value: branch,
                        label: branch,
                    }))}
                    placeholder={t(T.UI.FORM.SELECT_PLACEHOLDER)}
                />
                {branchData && !branchData.open && (
                    <InfoBox title={t(T.CONTACT_FORM.TITLE)} text={t(T.CONTACT_FORM.DESCRIPTION)} />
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
                            <h2>{branchData.name}</h2>
                            <p>
                                {branchData.address}
                            </p>
                            
                        </div>
                        <div className="preview-contact">
                            <div className="pp">
                                <img src={branchData.contactPerson.url} alt="rep" />
                            </div>
                            <h3>{branchData.contactPerson.name}</h3>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default LocationSelector;
