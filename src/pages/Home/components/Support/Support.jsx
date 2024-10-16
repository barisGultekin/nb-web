import React from "react";
import "./Support.scss";

// TODO: Add language support and content
import { useTranslation } from "react-i18next";
import { T } from "../../../../hooks/useTranslationMap";

import { useNavigate } from "react-router-dom";

import Button from "../../../../components/ui/Button/Button";
import { BUTTON_PROPS } from "../../../../hooks/useNameMap";

function Support() {
  const navigate = useNavigate();
  return (
    <div className="support">
      <div className="support-header">
        <div className="header-text">
          <h1>Success is for everyone</h1>
          <p>
            We offer free tutoring and classes for Bremen Pass and BuT holders.
            Every child deserves a quality education, and we’re here to make
            that possible! Click below to learn how your child can benefit from
            costless tutoring support.
          </p>
        </div>
        <Button
          variant={BUTTON_PROPS.VARIANT.SECONDARY}
          type={BUTTON_PROPS.TYPE.TEXT}
          text="Check Eligibility"
          onClick={() => {navigate('/support')}}
        />
      </div>

      <div className="cards">
        <div className="card">
          <div className="content">
            <h2>Bildung and Teilhaben (BuT)</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et
              massa mi. Aliquam in hen drerit urna
            </p>
          </div>
          <div className="image-wrapper">
            <img src="/assets/mock/supportPics/bundes.svg" alt="BuT" />
          </div>
        </div>

        <div className="card">
          <div className="content">
            <h2>Bremen Pass</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et
              massa mi. Aliquam in hen drerit urna
            </p>
          </div>
          <div className="image-wrapper">
            <img src="/assets/mock/supportPics/bremen.svg" alt="Bremen Pass" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Support;
