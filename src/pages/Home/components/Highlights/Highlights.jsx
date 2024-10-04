import React from "react";
import "./Highlights.scss";

//TODO: Add language support and content

const Highlights = () => {
  return (
    <div className="highlights">
      <div className="highlight-1 highlight-box">
        <div className="content">
          <h1>Tailored Learning (Quality)</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa
            mi. Aliquam in hen drerit urna.
          </p>
        </div>
        <div className="image">
          <img src="/assets/mock/highlightpics/students.png" alt="Students" />
        </div>
      </div>

      <div className="highlight-2 highlight-box">
        <div className="content">
          <h1>Free Practice Sessions</h1>
          <b>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</b>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa
            mi. Aliquam in hen drerit urna.
          </p>
        </div>
      </div>

      <div className="highlight-3 highlight-box">
        <div className="content">
          <h1>Personalized Progress Tracking</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa
            mi. Aliquam in hen drerit urna.
          </p>
        </div>
        <div className="image">
          <img src="/assets/mock/highlightpics/tracking.png" alt="Students" />
        </div>
      </div>

      <div className="highlight-4 highlight-box">
      <div className="content">
          <h1>Consultancy For Life</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa
            mi. Aliquam in hen drerit urna.
          </p>
        </div>
        <div className="image">
          <img src="/assets/mock/highlightpics/grad.png" alt="Students" />
        </div>
      </div>

      <div className="highlight-5 highlight-box">
        <p>500+</p>
        <h3>Students brought to succes.</h3>
        <img src="/assets/mock/highlightpics/logo-silhouette.png" alt="Students" />
      </div>
    </div>
  );
};

export default Highlights;
