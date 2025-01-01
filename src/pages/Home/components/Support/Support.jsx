import React from 'react'
import './Support.scss'

import { useTranslation } from 'react-i18next'
import { T } from '../../../../hooks/useTranslationMap'

import { useNavigate } from 'react-router-dom'

import Button from '../../../../components/ui/Button/Button'
import { BUTTON_PROPS } from '../../../../hooks/useNameMap'

import getImageUrl from '../../../../utils/getImgUrl'

function Support() {
  const navigate = useNavigate()

  const { t } = useTranslation()

  return (
    <div className="support">
      <div className="support-header">
        <div className="header-text">
          <h1>{t(T.HOME.SUPPORT.TITLE)}</h1>
          <p>{t(T.HOME.SUPPORT.DESCRIPTION)}</p>
        </div>
        <Button
          variant={BUTTON_PROPS.VARIANT.SECONDARY}
          type={BUTTON_PROPS.TYPE.TEXT}
          text={t(T.HOME.SUPPORT.CHECK_BUTTON)}
          onClick={() => {
            navigate('/support')
          }}
        />
      </div>

      <div className="cards">
        <div className="card">
          <div className="content">
            <h2>{t(T.HOME.SUPPORT.SECTION_TITLE_1)}</h2>
            <p>{t(T.HOME.SUPPORT.SECTION_DESCRIPTION_1)}</p>
          </div>
          <div className="image-wrapper">
            <img src={getImageUrl("site/bundes.svg")} alt="BuT" />
          </div>
        </div>

        <div className="card">
          <div className="content">
            <h2>{t(T.HOME.SUPPORT.SECTION_TITLE_2)}</h2>
            <p>{t(T.HOME.SUPPORT.SECTION_DESCRIPTION_2)}</p>
          </div>
          <div className="image-wrapper">
            <img src={getImageUrl("site/bremen.svg")} alt="Bremen Pass" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Support
