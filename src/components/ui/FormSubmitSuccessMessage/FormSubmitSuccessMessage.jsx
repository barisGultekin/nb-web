import React from 'react'

import './FormSubmitSuccessMessage.scss'

import Button from 'src/components/ui/Button/Button.jsx'

import { BUTTON_PROPS } from 'src/hooks/useNameMap.jsx'

import { useTranslation } from 'react-i18next'
import { T } from '../../../hooks/useTranslationMap'

import getImageUrl from '../../../utils/getImgUrl'

// TODO: Refactor into a proper component with dynamic context or design?

const FormSubmitSuccessMessage = ({ isNotifyMe, buttonOnClick }) => {
  const { t } = useTranslation()
  return (
    <div className="meeting-form success-message">
      <div className="header">
        <h1>
          {isNotifyMe
            ? t(T.CONTACT_FORM.NOTIFY_SUCCESS_TITLE)
            : t(T.MEETING_FORM.SUCCESS_TITLE)}
        </h1>
        <p>
          {isNotifyMe
            ? t(T.CONTACT_FORM.NOTIFY_SUCCESS_DESCRIPTION)
            : t(T.MEETING_FORM.SUCCESS_DESCRIPTION)}
        </p>
      </div>
      <div className="success-img-wrapper">
        <img src={getImageUrl("ui/approval.webp")} alt="Approved" />
      </div>
      <div className="button-bar">
        <Button
          onClick={buttonOnClick}
          text={t(T.MEETING_FORM.BUTTONS.START_NEW)}
          variant={BUTTON_PROPS.VARIANT.PRIMARY}
        />
      </div>
    </div>
  )
}

export default FormSubmitSuccessMessage
