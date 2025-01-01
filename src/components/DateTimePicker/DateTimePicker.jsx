import React, { useEffect } from "react";
import "./DateTimePicker.scss";

import { useTranslation } from "react-i18next";
import { T } from "../../hooks/useTranslationMap";

const DateTimePicker = ({
  selectedDate,
  setSelectedDate,
  selectedTime,
  setSelectedTime,
  availableHours,
  availabilityData,
}) => {
  const { t } = useTranslation();

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const monthAcronyms = [
      t(T.UI.MONTHS.JAN),
      t(T.UI.MONTHS.FEB),
      t(T.UI.MONTHS.MAR),
      t(T.UI.MONTHS.APR),
      t(T.UI.MONTHS.MAY),
      t(T.UI.MONTHS.JUN),
      t(T.UI.MONTHS.JUL),
      t(T.UI.MONTHS.AUG),
      t(T.UI.MONTHS.SEP),
      t(T.UI.MONTHS.OCT),
      t(T.UI.MONTHS.NOV),
      t(T.UI.MONTHS.DEC),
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
    <div className="time-date">
      <div className="pick-row">
        <p>{t(T.MEETING_FORM.SELECT_DATE)}</p>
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
        <p>{t(T.MEETING_FORM.SELECT_TIME)}</p>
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