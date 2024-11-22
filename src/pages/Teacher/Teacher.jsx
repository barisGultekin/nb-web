import React, { useState, useEffect } from 'react'

import './Teacher.scss'
import { useParams, useNavigate, NavLink } from 'react-router-dom'

import DateTimePicker from '../../components/DateTimePicker/DateTimePicker'
import TeacherCard from '../../components/TeacherCard/TeacherCard.jsx'

import Button from '../../components/ui/Button/Button.jsx'
import { BUTTON_PROPS } from '../../hooks/useNameMap.jsx'

import { useIcon, ICONS } from '../../hooks/useIcon.jsx'

import { teachers } from "src/tempData/teachers.js";

function Teacher() {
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
        {useIcon(ICONS.CHEVRON_LEFT)}Back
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
              <h3>{teacher.branch}</h3>
            </div>
          </div>

          <div className="info">
            <h4>About Lesson Booking</h4>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et
              massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien
              fringilla, mattis ligula consectetur, ultrices mauris. Maecenas
              vitae mattis tellus.
            </p>
          </div>

          <div className="lesson-picker-wrapper">
            <h4>Slots</h4>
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
                onClick={() => {console.log("Not logged in.")}}
                text="Book Lesson"
                variant={BUTTON_PROPS.VARIANT.PRIMARY}
                state={BUTTON_PROPS.STATE.INACTIVE}
              />
              <div className="meeting-warning">
                <h2>You need a Bosphorus account to make appointments.</h2>
                <p>
                  Contact us to become a part of the Nachhilfe Bosphorus club.
                </p>
                <NavLink to="/contact" className="button-wrapper">
                  <Button
                    text="Contact Us"
                    variant={BUTTON_PROPS.VARIANT.PRIMARY}
                  />
                </NavLink>
              </div>
            </div>
          </div>

          <div className="related-teachers">
            <h2>Related Teachers</h2>
            <div className="related-teachers-list">
              {relatedTeachers.map((relatedTeacher) => (
                <TeacherCard teacher={relatedTeacher} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Teacher
