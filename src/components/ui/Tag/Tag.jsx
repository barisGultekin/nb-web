import React from 'react';
import './Tag.scss';

const Tag = ({ text, course }) => {
  return (
    <div className={`tag ${course}`}>
      {text}
    </div>
  );
};

export default Tag;