import React from "react";
import TextInput from "src/components/ui/TextInput/TextInput.jsx";
import ValidationError from "src/components/ui/ValidationError/ValidationError.jsx";
import "./ContactInfoFormBasic.scss";

import { useTranslation } from "react-i18next";
import { T } from "../../hooks/useTranslationMap";

const ContactInfoFormBasic = ({ formData, handleFormDataChange, formErrors }) => {
  const { t } = useTranslation();

  return (
    <div className="notifyMeForm">
      <div className="form-row">
        <div className="field">
          <p>{t(T.CONTACT_FORM.LABEL_FIRST_NAME)}</p>
          <TextInput
            type="text"
            name="firstName"
            autoComplete="given-name"
            placeholder={t(T.CONTACT_FORM.PLACEHOLDER_FIRST_NAME)}
            value={formData?.firstName}
            onChange={handleFormDataChange}
          />
          {formErrors.firstName && (
            <ValidationError error={t(T.CONTACT_FORM.ERROR_FIRST_NAME)} />
          )}
        </div>
        <div className="field">
          <p>{t(T.CONTACT_FORM.LABEL_LAST_NAME)}</p>
          <TextInput
            type="text"
            name="lastName"
            autoComplete="family-name"
            placeholder={t(T.CONTACT_FORM.PLACEHOLDER_LAST_NAME)}
            value={formData?.lastName}
            onChange={handleFormDataChange}
          />
          {formErrors.lastName && (
            <ValidationError error={t(T.CONTACT_FORM.ERROR_LAST_NAME)} />
          )}
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <p>{t(T.CONTACT_FORM.LABEL_PHONE)}</p>
          <TextInput
            type="tel"
            name="phoneNumber"
            autoComplete="tel"
            placeholder={t(T.CONTACT_FORM.PLACEHOLDER_PHONE)}
            value={formData?.phoneNumber}
            onChange={handleFormDataChange}
          />
          {formErrors.phoneNumber && (
            <ValidationError error={t(T.CONTACT_FORM.ERROR_PHONE)} />
          )}
        </div>
        <div className="field">
          <p>{t(T.CONTACT_FORM.LABEL_EMAIL)}</p>
          <TextInput
            type="email"
            name="email"
            autoComplete="email"
            placeholder={t(T.CONTACT_FORM.PLACEHOLDER_EMAIL)}
            value={formData?.email}
            onChange={handleFormDataChange}
          />
          {formErrors.email && (
            <ValidationError error={t(T.CONTACT_FORM.ERROR_EMAIL)} />
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactInfoFormBasic;