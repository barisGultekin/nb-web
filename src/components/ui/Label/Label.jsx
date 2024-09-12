import React from 'react'
import './Label.scss';

const Label = ({ text, status }) => {
  return (
    <div className={`label ${status}`}>
      {text}
    </div>
  )
}

export default Label