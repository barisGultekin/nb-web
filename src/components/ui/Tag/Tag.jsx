import React from 'react';
import './Tag.scss';

const Tag = ({ text, color }) => {
  return (
    <div className={`tag ${color}`}>
      {text}
    </div>
  );
};

export default Tag;