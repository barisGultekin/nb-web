import React, { useState, useEffect, useRef } from 'react'
import './MeetingForm.scss'

import { mockData } from './mockData'
import { branches } from '../../tempData/branches'

import StepIndicator from './components/StepIndicator/StepIndicator'

import LocationSelector from './components/LocationSelector/LocationSelector'
import DateTimePicker from '../DateTimePicker/DateTimePicker.jsx'
import ContactInfoFormBasic from 'src/components/ContactInfoFormBasic/ContactInfoFormBasic.jsx'
import ReviewStep from './components/ReviewStep/ReviewStep'

import FormSubmitSuccessMessage from 'src/components/ui/FormSubmitSuccessMessage/FormSubmitSuccessMessage.jsx'

import Button from '../ui/Button/Button'
import { BUTTON_PROPS } from '../../hooks/useNameMap.jsx'

import { scrollToElement } from 'src/hooks/useScroll.js'

import { useTranslation } from 'react-i18next'
import { T } from '../../hooks/useTranslationMap.js'

const MeetingForm = ({ refProp }) => {
  const { t } = useTranslation();

  const formRef = refProp || useRef(null)
  const offset = -120

  // INITIAL FORM STATE
  const [step, setStep] = useState(1)

  const [location, setLocation] = useState(0)
  const [selectedDate, setSelectedDate] = useState('')
  const [availableHours, setAvailableHours] = useState([])
  const [selectedTime, setSelectedTime] = useState('')
  const [contactInfo, setContactInfo] = useState({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    email: '',
  })
  const [formErrors, setFormErrors] = useState({})
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [isNotifyForm, setIsNotifyForm] = useState(false)

  const branchData = location >= 0 ? branches[location] : null

  // SET AVAILABLE HOURS DEPENDING ON LOCATION AND DATE
  useEffect(() => {
    if (location >= 0 && branchData && branchData.open && selectedDate) {
      const dateData = branchData.dates.find(
        (entry) => entry.date === selectedDate
      )
      if (dateData) {
        setAvailableHours(dateData.hours)
      } else {
        setAvailableHours([])
      }
    }
  }, [location, selectedDate])

  // FORM VALIDATIONS
  // TODO: Rework form validation.
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const phoneRegex = /^[0-9]+$/

  const validateForm = () => {
    const errors = {}
    if (!emailRegex.test(contactInfo.email)) {
      errors.email = t(T.CONTACT_FORM.ERROR_EMAIL)
    }
    if (!phoneRegex.test(contactInfo.phoneNumber)) {
      errors.phoneNumber = t(T.CONTACT_FORM.ERROR_PHONE)
    }
    if (!contactInfo.firstName.trim()) {
      errors.firstName = t(T.CONTACT_FORM.ERROR_FIRST_NAME)
    }
    if (!contactInfo.lastName.trim()) {
      errors.lastName = t(T.CONTACT_FORM.ERROR_LAST_NAME)
    }
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  // FORM HANDLERS
  const handleNext = () => {
    if (step === 1 && location >= 0) {
      setStep(2) // Date & Time
    } else if (step === 2 && selectedDate && selectedTime) {
      setStep(3) // Contact Info
    } else if (step === 3 && validateForm()) {
      setStep(4) // Review
    }
    scrollToElement(formRef, offset)
  }

  const handleBack = () => {
    if (step > 1) setStep(step - 1)
    scrollToElement(formRef, offset)
  }

  const resetForm = () => {
    setStep(1)
    setLocation(0)
    setSelectedDate('')
    setSelectedTime('')
    setContactInfo({
      firstName: '',
      lastName: '',
      phoneNumber: '',
      email: '',
    })
    setAvailableHours([])
    setFormSubmitted(false)
    setIsNotifyForm(false)
    setFormErrors({})
  }

  const handleSubmit = () => {
    if (validateForm()) {
      console.log('Meeting confirmed:', {
        location,
        selectedDate,
        selectedTime,
        contactInfo,
      })
      setFormSubmitted(true)
      setIsNotifyForm(false)
      scrollToElement(formRef, offset)
    }
  }

  const handleNotifyMe = () => {
    if (validateForm()) {
      console.log('Notify me request:', contactInfo)
      setFormSubmitted(true)
      setIsNotifyForm(true)
      scrollToElement(formRef, offset)
    }
  }

  const handleContactInfoChange = (event) => {
    let { name, value } = event.target
    setContactInfo((prev) => ({ ...prev, [name]: value }))
  }

  // SUCCESS MESSAGE
  if (formSubmitted) {
    return (
      <FormSubmitSuccessMessage
        isNotifyMe={isNotifyForm}
        buttonOnClick={resetForm}
      />
    )
  }

  // COMPONENT
  return (
    <div className="meeting-form" ref={formRef}>
      <div className="form-content">
        <div className="header">
          <h1>{t(T.MEETING_FORM.TITLE)}</h1>
          <p>
          {t(T.MEETING_FORM.DESCRIPTION)}
          </p>
          <StepIndicator currentStep={step} />
        </div>

        <div className="form-steps">
          {step === 1 && (
            <LocationSelector
              branches={branches}
              location={location}
              setLocation={setLocation}
              branchData={branchData}
              contactInfo={contactInfo}
              setContactInfo={setContactInfo}
              formErrors={formErrors}
              handleContactInfoChange={handleContactInfoChange}
            />
          )}

          {step === 2 && branchData && branchData.open && (
            <DateTimePicker
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              selectedTime={selectedTime}
              setSelectedTime={setSelectedTime}
              availableHours={availableHours}
              availabilityData={branchData.dates}
            />
          )}

          {step === 3 && branchData && branchData.open && (
            <ContactInfoFormBasic
              formData={contactInfo}
              handleFormDataChange={handleContactInfoChange}
              formErrors={formErrors}
            />
          )}

          {step === 4 && (
            <ReviewStep
              location={branches[location].name}
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              contactInfo={contactInfo}
            />
          )}
        </div>
      </div>

      <div className="button-bar">
        {step === 1 && (
          <div className="navigation-buttons">
            <span></span>
            {branchData && branchData.open && (
              <Button
                onClick={handleNext}
                text={t(T.MEETING_FORM.BUTTONS.NEXT_DATE)}
                variant={BUTTON_PROPS.VARIANT.SECONDARY}
              />
            )}
            {branchData && !branchData.open && (
              <Button
                onClick={handleNotifyMe}
                text={t(T.CONTACT_FORM.NOTIFY_BUTTON)}
                variant={BUTTON_PROPS.VARIANT.PRIMARY}
              />
            )}
          </div>
        )}

        {step === 2 && (
          <div className="navigation-buttons">
            <Button
              onClick={handleBack}
              text={t(T.MEETING_FORM.BUTTONS.BACK_LOCATION)}
              variant={BUTTON_PROPS.VARIANT.TERNARY}
            />
            <Button
              onClick={handleNext}
              text={t(T.MEETING_FORM.BUTTONS.NEXT_CONTACT)}
              variant={BUTTON_PROPS.VARIANT.SECONDARY}
            />
          </div>
        )}

        {step === 3 && (
          <div className="navigation-buttons">
            <Button
              onClick={handleBack}
              text={t(T.MEETING_FORM.BUTTONS.BACK_DATE)}
              variant={BUTTON_PROPS.VARIANT.TERNARY}
            />
            <Button
              onClick={handleNext}
              text={t(T.MEETING_FORM.BUTTONS.NEXT_REVIEW)}
              variant={BUTTON_PROPS.VARIANT.SECONDARY}
            />
          </div>
        )}

        {step === 4 && (
          <div className="navigation-buttons">
            <Button
              onClick={handleBack}
              text={t(T.UI.BACK)}
              variant={BUTTON_PROPS.VARIANT.TERNARY}
            />
            <Button
              onClick={handleSubmit}
              text={t(T.MEETING_FORM.BUTTONS.APPROVE)}
              variant={BUTTON_PROPS.VARIANT.PRIMARY}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default MeetingForm
