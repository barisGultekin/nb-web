import React, { useEffect, useState } from "react";
import "./Testimonials.scss";

import { useIcon, ICONS } from "../../../../hooks/useIcon";

import { testimonialData } from "./testimonialData";

import Testimonial from "./Testimonial/Testimonial";

const Testimonials = () => {
  const [personIndex, setPersonIndex] = useState(1);

  // BUTTON HANDLERS
  const handleNextPerson = () => {
    if (personIndex === testimonialData.length - 1) {
      setPersonIndex(0);
    } else {
      setPersonIndex(personIndex + 1);
    }
  };

  const handlePrevPerson = () => {
    if (personIndex === 0) {
      setPersonIndex(testimonialData.length - 1);
    } else {
      setPersonIndex(personIndex - 1);
    }
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      handleNextPerson();
    }, 3000);

    return () => clearInterval(intervalId);
  }, [personIndex]);

  return (
    <div className="testimonials">
      <div className="rating-img">
        <img
          src="/assets/mock/testimonialPics/rating.png"
          alt="Google Rating: 4.9"
        />
      </div>
      <div className="desktop-list">
        {testimonialData.map((person) => (
          <Testimonial key={person.id} person={person} />
        ))}
      </div>

      <div className="mobile-list">
        <div className="slides" style={{ translate: `${-100 * personIndex}%` }}>
          {testimonialData.map((person) => (
            <Testimonial key={person.id} person={person} />
          ))}
        </div>
        <div className="indicators">
          {testimonialData.map((_, index) => (
            <button
              key={index}
              onClick={() => setPersonIndex(index)}
              className={index === personIndex ? "active" : ""}
              aria-label={`Go to Image: ${index + 1}`}
            ></button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
