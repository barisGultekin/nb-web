import React, { useState } from 'react';
import './SelectInput.scss';

const SelectInput = ({
  icon,
  value,
  onChange,
  options = [],
  name,
  id,
  placeholder = 'Select an option...',
  ...props
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleSelectOption = (optionValue) => {
    onChange(optionValue);
    setIsDropdownOpen(false);
  };

  const wrapperClassNames = `select-input-wrapper ${icon ? 'has-icon' : ''} ${isDropdownOpen ? 'open' : ''}`;

  return (
    <div className={wrapperClassNames}>
      {icon && <span className="select-input-icon">{icon}</span>}
      <div
        className="select-input"
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        {...props}
      >
        {value ? (
          <span className="selected-value">{value}</span>
        ) : (
          <span className="placeholder">{placeholder}</span>
        )}
        <span className="dropdown-icon">▼</span>
      </div>
      {isDropdownOpen && (
        <ul className="dropdown">
          {options.map((option) => (
            <li
              key={option.value}
              className={`dropdown-option ${value === option.value ? 'selected' : ''}`}
              onClick={() => handleSelectOption(option.value)}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SelectInput;