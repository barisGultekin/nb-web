import React from "react";
import SelectInput from "../../../ui/SelectInput/SelectInput";
import TextInput from "../../../ui/TextInput/TextInput";

const LocationSelector = ({
  mockData,
  location,
  setLocation,
  branchData,
  handleNotifyMe,
  contactInfo,
  setContactInfo,
}) => {
  return (
    <div className="location step">
      <div className="location-selector">
        <p>Select a location</p>
        <SelectInput
          value={location}
          onChange={(selectedValue) => {
            setLocation(selectedValue);
            setContactInfo({
              ...contactInfo,
              firstName: "",
              lastName: "",
              phoneNumber: "",
              email: "",
            });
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
          <div className="step info-form">
            <div className="form-row">
              <div className="field">
                <p>First Name</p>
                <TextInput
                  type="text"
                  placeholder="First Name"
                  value={contactInfo.firstName}
                  onChange={(e) =>
                    setContactInfo({
                      ...contactInfo,
                      firstName: e.target.value,
                    })
                  }
                />
              </div>

              <div className="field">
                <p>Last Name</p>
                <TextInput
                  type="text"
                  placeholder="Last Name"
                  value={contactInfo.lastName}
                  onChange={(e) =>
                    setContactInfo({
                      ...contactInfo,
                      lastName: e.target.value,
                    })
                  }
                />
              </div>
            </div>

            <div className="form-row">
              <div className="field">
                <p>Phone Number</p>
                <TextInput
                  type="tel"
                  placeholder="Phone Number"
                  value={contactInfo.phoneNumber}
                  onChange={(e) =>
                    setContactInfo({
                      ...contactInfo,
                      phoneNumber: e.target.value,
                    })
                  }
                />
              </div>
              <div className="field">
                <p>Email</p>
                <TextInput
                  type="email"
                  placeholder="Email"
                  value={contactInfo.email}
                  onChange={(e) =>
                    setContactInfo({
                      ...contactInfo,
                      email: e.target.value,
                    })
                  }
                />
              </div>
            </div>

            <div className="button-bar">
              <button onClick={handleNotifyMe}>Notify Me</button>
            </div>
          </div>
        )}

        {branchData && branchData.open && (
          <div>
            <h2>{location}</h2>
          </div>
        )}
      </div>
    </div>
  );
};

export default LocationSelector;
