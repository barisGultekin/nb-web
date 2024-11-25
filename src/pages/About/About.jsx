import React from 'react'

import { useTranslation } from 'react-i18next'
import { T } from '../../hooks/useTranslationMap'

function About() {
  const { t } = useTranslation()
  return (
    <div>
      <h1>{t(T.ABOUT.TITLE)}</h1>
      <p>{t(T.ABOUT.DESCRIPTION)}</p>
    </div>
  )
}

export default About
