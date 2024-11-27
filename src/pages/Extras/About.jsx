import React from 'react'
import './Legals.scss'

import { useTranslation } from 'react-i18next'
import { T } from '../../hooks/useTranslationMap'

import Footer from '../../components/Footer/Footer'

function About() {
  const { t } = useTranslation()

  return (
    <div className="legals-page">
      <div className="legals-content">
        <h1>{t(T.ABOUT.TITLE)}</h1>
        <p>{t(T.ABOUT.DESCRIPTION)}</p>
      </div>
      <Footer />
    </div>
  )
}

export default About
