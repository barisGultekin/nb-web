import React from "react";
import "./Highlights.scss";

//TODO: Add language support and content

const Highlights = () => {
  return (
    <div className="highlights">
      <div className="highlight-1 highlight-box">
        <div className="content">
          <h2>Tailored Learning (Quality)</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde cum
            provident ad, inventore aperiam totam alias quaerat quos earum
            cupiditate.
          </p>
        </div>
        <div className="image-lg">
          <img src="/assets/mock/highlightpics/students.png" alt="Students" />
        </div>
      </div>

      <div className="highlight-2 highlight-box">
        <div className="content">
          <h2>Free Practice Sessions</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>
        <div className="image">
          <img src="/assets/mock/highlightpics/practice.png" alt="Practice" />
        </div>
      </div>

      <div className="highlight-3 highlight-box">
        <div className="content">
          <h2>Personalized Progress Tracking</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>
        <div className="image">
          <img src="/assets/mock/highlightpics/tracking.png" alt="Tracking" />
        </div>
      </div>

      <div className="highlight-4 highlight-box">
        <div className="content">
          <h2>Consultancy For Life</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>
        <div className="image">
          <img src="/assets/mock/highlightpics/graduate.png" alt="Graduation" />
        </div>
      </div>

      <div className="highlight-5 highlight-box">
        <p>500+</p>
        <h3>Students brought to succes.</h3>
        <img
          src="/assets/mock/highlightpics/silhouette.svg"
          alt="Nachhilfe Bosphorus"
        />
      </div>
    </div>
  );
};

export default Highlights;
