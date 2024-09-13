import React from 'react';
import './TimeTag.scss';

const TimeTag = ({ text }) => {
  return (
    <div className="time-tag">
      {text}
    </div>
  )
}

export default TimeTag