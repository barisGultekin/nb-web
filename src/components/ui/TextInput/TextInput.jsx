import React from 'react';
import './TextInput.scss';

const TextInput = ({
  type = 'text',
  icon,
  value,
  onChange,
  name,
  id,
  ...props
}) => {
  const wrapperClassNames = `text-input-wrapper ${icon ? 'has-icon' : ''}`;

  return (
    <div className={wrapperClassNames}>
      {icon && <span className="text-input-icon">{icon}</span>}
      <input
        type={type}
        className="text-input"
        value={value}
        onChange={onChange}
        name={name}
        id={id}
        {...props}
      />
    </div>
  );
};

export default TextInput;