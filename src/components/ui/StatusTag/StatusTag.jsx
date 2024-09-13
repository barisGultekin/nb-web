import React from 'react';
import './StatusTag.scss';

const StatusTag = ({ text, status }) => {
  return (
    <div className={`status-tag ${status}`}>
      {text}
    </div>
  )
}

export default StatusTag