import React, { useEffect, useState } from "react";
import "./Testimonials.scss";

import { useTranslation } from "react-i18next";
import { T } from "../../../../hooks/useTranslationMap";

import Testimonial from "./Testimonial/Testimonial";

import getImageUrl from "../../../../utils/getImgUrl";

const Testimonials = () => {
  const { t } = useTranslation();
  const [personIndex, setPersonIndex] = useState(0);

  const testimonialData = [
    {
      id: 1,
      name: t(T.HOME.TESTIMONIALS.NAME_1),
      job: t(T.HOME.TESTIMONIALS.JOB_1),
      comment: t(T.HOME.TESTIMONIALS.COMMENT_1),
      url: getImageUrl("ui/pp-placeholder.webp"),
    },
    {
      id: 2,
      name: t(T.HOME.TESTIMONIALS.NAME_2),
      job: t(T.HOME.TESTIMONIALS.JOB_2),
      comment: t(T.HOME.TESTIMONIALS.COMMENT_2),
      url: getImageUrl("ui/pp-placeholder.webp"),
    },
    {
      id: 3,
      name: t(T.HOME.TESTIMONIALS.NAME_3),
      job: t(T.HOME.TESTIMONIALS.JOB_3),
      comment: t(T.HOME.TESTIMONIALS.COMMENT_3),
      url: getImageUrl("ui/pp-placeholder.webp"),
    },
  ];

  // BUTTON HANDLERS
  const handleNextPerson = () => {
    setPersonIndex((prevIndex) => (prevIndex + 1) % testimonialData.length);
  };

  const handlePrevPerson = () => {
    setPersonIndex(
      (prevIndex) => (prevIndex - 1 + testimonialData.length) % testimonialData.length
    );
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      handleNextPerson();
    }, 3000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="testimonials">
      <div className="rating-img">
        <img
          src={getImageUrl("site/rating.webp")}
          alt="Google Rating: 4.9"
        />
      </div>
      <div className="stack-view">
        {testimonialData.map((person) => (
          <Testimonial key={person.id} person={person} />
        ))}
      </div>

      <div className="slide-view">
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