import React from 'react';
import './TextInput.scss';

const TextInput = ({ type = 'text', icon, ...props }) => {
  return (
    <div className={`text-input-wrapper ${icon ? 'has-icon' : ''}`}>
      {icon && <span className="text-input-icon">{icon}</span>}
      <input type={type} className="text-input" {...props} />
    </div>
  );
};

export default TextInput;