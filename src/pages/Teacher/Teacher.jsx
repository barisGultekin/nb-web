import React, { useState, useEffect } from 'react'

import './Teacher.scss'
import { useParams, useNavigate, NavLink } from 'react-router-dom'

import DateTimePicker from '../../components/DateTimePicker/DateTimePicker'
import TeacherCard from '../../components/TeacherCard/TeacherCard.jsx'

import Button from '../../components/ui/Button/Button.jsx'
import { BUTTON_PROPS } from '../../hooks/useNameMap.jsx'

import { useIcon, ICONS } from '../../hooks/useIcon.jsx'

import { teachers } from 'src/tempData/teachers.js'

import { useTranslation } from 'react-i18next'
import { T } from '../../hooks/useTranslationMap.js'

function Teacher() {
  const { t } = useTranslation()

  const { teacherID } = useParams()
  const teacher = teachers.find((t) => t._id === teacherID)

  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [availableHours, setAvailableHours] = useState([])

  const navigate = useNavigate()

  useEffect(() => {
    const dateData = teacher.availableHours.find(
      (entry) => entry.date === selectedDate
    )
    setAvailableHours(dateData ? dateData.hours : [])
  }, [selectedDate, teacher.availableHours])

  const handleSubmit = () => {
    if (selectedDate && selectedTime) {
      console.log(
        `Lesson booked with ${teacher.fullName} on ${selectedDate} at ${selectedTime}`
      )
      Teacher
    } else {
      alert('Please select both date and time before booking.')
    }
  }

  const getRelatedTeachers = (selectedTeacher, teachers) => {
    return teachers.filter(
      (teacher) =>
        teacher.fields.some((field) =>
          selectedTeacher.fields.some((stField) => stField === field)
        ) && teacher._id !== selectedTeacher._id
    )
  }

  const relatedTeachers = getRelatedTeachers(teacher, teachers)

  return (
    <div className="teacher-page">
      <div
        className="top-bar"
        onClick={() => {
          navigate(-1)
        }}
      >
        {useIcon(ICONS.CHEVRON_LEFT)}
        {t(T.UI.BACK)}
      </div>

      <div className="teacher">
        <div className="desktop-pic pp">
          <img src={teacher.image} alt={teacherID} />
        </div>

        <div className="teacher-content">
          <div className="teacher-header">
            <div className="mobile-pic pp">
              <img src={teacher.image} alt={teacherID} />
            </div>
            <div className="title">
              <h1>{teacher.fullName}</h1>
              <h3>
                {teacher.fields && teacher.fields.length > 0
                  ? teacher.fields
                      .map((field) =>
                        t(
                          T.COURSE_CATEGORIES[field.toUpperCase()] ||
                            `courseCategories.${field.toLowerCase()}`
                        )
                      )
                      .join(', ')
                  : 'Not specified.'}
              </h3>
            </div>
          </div>

          <div className="info">
            <h4>{t(T.TEACHER.LESSON_PICKER.TITLE)}</h4>
            <p>{t(T.TEACHER.LESSON_PICKER.DESCRIPTION)}</p>
          </div>

          <div className="lesson-picker-wrapper">
            <h4>{t(T.TEACHER.LESSON_PICKER.SLOTS)}</h4>
            <DateTimePicker
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              selectedTime={selectedTime}
              setSelectedTime={setSelectedTime}
              availableHours={availableHours}
              availabilityData={teacher.availableHours}
              dateLabel="Select a Lesson Date"
              timeLabel="Select a Lesson Time"
            />
            <div className="button-bar">
              {/* TODO: Adjust when authentication is implemented */}
              <Button
                onClick={() => {
                  console.log('Not logged in.')
                }}
                text={t(T.TEACHER.LESSON_PICKER.BOOK_BUTTON)}
                variant={BUTTON_PROPS.VARIANT.PRIMARY}
                state={BUTTON_PROPS.STATE.INACTIVE}
              />
              <div className="meeting-warning">
                <h2>{t(T.WARNINGS.YOU_NEED_ACCOUNT_TITLE)}</h2>
                <p>{t(T.WARNINGS.YOU_NEED_ACCOUNT_DESCRIPTION)}</p>
                <NavLink to="/contact" className="button-wrapper">
                  <Button
                    text={t(T.WARNINGS.YOU_NEED_ACCOUNT_BUTTON)}
                    variant={BUTTON_PROPS.VARIANT.PRIMARY}
                  />
                </NavLink>
              </div>
            </div>
          </div>

          <div className="related-teachers-section">
            <h2>{t(T.TEACHER.LESSON_PICKER.RELATED_TEACHERS)}</h2>
            <div className="related-teachers">
              <div className="related-teachers-list">
                {relatedTeachers.map((relatedTeacher) => (
                  <TeacherCard teacher={relatedTeacher} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Teacher
