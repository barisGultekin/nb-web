import React, { useEffect } from "react";
import "./DateTimePicker.scss";

const DateTimePicker = ({
  selectedDate,
  setSelectedDate,
  selectedTime,
  setSelectedTime,
  availableHours,
  availabilityData,
  dateLabel = "Select a Date",
  timeLabel = "Select a Time",
}) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const monthAcronyms = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    const day = date.getDate();
    const month = monthAcronyms[date.getMonth()];
    return { month, day };
  };

  // DEFAULT DATE
  useEffect(() => {
    if (!selectedDate && availabilityData.length > 0) {
      setSelectedDate(availabilityData[0].date); // FIRST AVAILABLE DATE
      setSelectedTime("");
    }
  }, [selectedDate, availabilityData, setSelectedDate, setSelectedTime]);

  return (
    <div className="time-date step">
      <div className="pick-row">
        <p>{dateLabel}</p>
        <div className="pick-list">
          {availabilityData.map((entry) => {
            const { month, day } = formatDate(entry.date);

            return (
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
                <div className="date-tag">{month}</div>
                <div className="date-tag">{day}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="pick-row">
        <p>{timeLabel}</p>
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
