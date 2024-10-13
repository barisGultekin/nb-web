import React from "react";
import "./Testimonial.scss";

const Testimonial = ({ person }) => {
  return (
    <div className="testimonial">
      <div className="testimonial-header">
        <img src={person.url} alt={person.name} />
        <div className="person-info">
          <h2>{person.name}</h2>
          <p>{person.job}</p>
          <p className="comment-mobile">{person.comment}</p>
        </div>
      </div>
      <p className="comment">{person.comment}</p>
    </div>
  );
};

export default Testimonial;
