import React from 'react'
import { useState } from 'react'

import './Login.scss'

import { NavLink } from 'react-router-dom'

import TextInput from '../../components/ui/TextInput/TextInput'
import Button from '../../components/ui/Button/Button.jsx'

import { useIcon, ICONS } from '../../hooks/useIcon.jsx'
import { BUTTON_PROPS } from '../../hooks/useNameMap.jsx'

import { useTranslation } from 'react-i18next';
import { T } from '../../hooks/useTranslationMap.js'

function Login() {
  const [userType, setUserType] = useState('student')
  
  const { t } = useTranslation();

  const handleTabClick = ( type ) => {
    setUserType(type);
  }

  return (
    <div className="login">
      <div className="login-box">
        <div className="header">
          <h1>{t(T.LOGIN_FORM.TITLE)}</h1>
          <p>{t(T.LOGIN_FORM.DESCRIPTION)}</p>
        </div>

        <div className="account-tabs">
          <div
            className={`tab ${userType === 'student' ? 'active' : ''}`}
            onClick={() => handleTabClick('student')}
          >
            {t(T.LOGIN_FORM.USER.STUDENT)}
          </div>
          <div
            className={`tab ${userType === 'teacher' ? 'active' : ''}`}
            onClick={() => handleTabClick('teacher')}
          >
            {t(T.LOGIN_FORM.USER.TEACHER)}
          </div>
          <div
            className={`tab ${userType === 'admin' ? 'active' : ''}`}
            onClick={() => handleTabClick('admin')}
          >
            {t(T.LOGIN_FORM.USER.ADMIN)}
          </div>
        </div>

        <div className="inputs">
          <div className="input">
            <p>{t(T.LOGIN_FORM.EMAIL)}</p>
            <TextInput
              type="email"
              placeholder={t(T.LOGIN_FORM.EMAIL_PLACEHOLDER)}
              icon={useIcon(ICONS.EMAIL)}
            />
          </div>
          <div className="input">
            <p>{t(T.LOGIN_FORM.PASSWORD)}</p>
            <TextInput
              type="password"
              placeholder={t(T.LOGIN_FORM.PASSWORD_PLACEHOLDER)}
              icon={useIcon(ICONS.PASSWORD)}
            />
          </div>
        </div>

        <div className="buttons">
          <Button
            variant={BUTTON_PROPS.VARIANT.PRIMARY}
            type={BUTTON_PROPS.TYPE.TEXT}
            text={t(T.LOGIN_FORM.BUTTON)}
          />
          <p>
          {t(T.LOGIN_FORM.FORGOT_TEXT)}
            <NavLink to="/">
              <b>{t(T.LOGIN_FORM.FORGOT_LINK)}</b>
            </NavLink>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
