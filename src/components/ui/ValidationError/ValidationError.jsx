import React from "react";

import "./ValidationError.scss";

// TODO: Language Support
const ValidationError = ({error}) => {
  return <p className="form-error">{error}</p>;
};

export default ValidationError;
