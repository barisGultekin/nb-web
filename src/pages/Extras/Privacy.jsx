import React from 'react'
import './Legals.scss'

import { useTranslation } from 'react-i18next'
import { T } from '../../hooks/useTranslationMap'

import Footer from '../../components/Footer/Footer'

const Privacy = () => {
  const { t } = useTranslation()
  return (
    <div className="legals-page">
      <div className="legals-content">
        <h1>{t(T.PRIVACY.TITLE)}</h1>
        <p>{t(T.PRIVACY.DESCRIPTION)}</p>
      </div>
      <Footer />
    </div>
  )
}

export default Privacy
