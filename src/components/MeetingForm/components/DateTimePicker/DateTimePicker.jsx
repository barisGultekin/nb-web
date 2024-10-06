import React from "react";
import './DateTimePicker.scss';

const DateTimePicker = ({
  selectedDate,
  setSelectedDate,
  selectedTime,
  setSelectedTime,
  availableHours,
  branchData,
}) => {
  return (
    <div className="time-date step">
      <div className="pick-row">
        <p>Select a Date</p>
        <div className="pick-list">
          {branchData.dates.map((entry) => (
            <div
              key={entry.date}
              className={`date-button ${
                selectedDate === entry.date ? "selected" : ""
              }`}
              onClick={() => {
                setSelectedDate(entry.date);
                setSelectedTime("");
              }}
            >
              {entry.date}
            </div>
          ))}
        </div>
      </div>

      <div className="pick-row">
        <p>Select a Time</p>
        <div className="pick-list">
          {availableHours.map((hour) => (
            <div
              key={hour.time}
              className={`time-button ${
                selectedTime === hour.time ? "selected" : ""
              } ${!hour.available ? "unavailable" : ""}`}
              onClick={() => hour.available && setSelectedTime(hour.time)}
            >
              {hour.time}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DateTimePicker;