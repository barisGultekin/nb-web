import React, { useState } from 'react';
import './SelectInput.scss';

import { useIcon, ICONS } from '../../../hooks/useIcon';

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
        {value >= 0 ? (
          <span className="selected-value">{options[value].label}</span>
        ) : (
          <span className="placeholder">{placeholder}</span>
        )}
        <span className="dropdown-icon">{useIcon(ICONS.CHEVRON_DOWN)}</span>
      </div>
      {isDropdownOpen && (
        <ul className="dropdown">
          {options.map((option, index) => (
            <li
              key={option.value.id}
              className={`dropdown-option ${value === index ? 'selected' : ''}`}
              onClick={() => handleSelectOption(index)}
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