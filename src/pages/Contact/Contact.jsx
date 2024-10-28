import React, { useRef } from 'react'
import './Contact.scss'

import MeetingForm from '../../components/MeetingForm/MeetingForm'
import ContactInfo from '../../components/ContactInfo/ContactInfo'

import { scrollToElement } from 'src/hooks/useScroll.js'

function Contact() {
  const meetingFormRef = useRef(null)

  return (
    <div className="contact-page">
      <ContactInfo
        scrollToMeetingForm={() => scrollToElement(meetingFormRef)}
      />
      <MeetingForm refProp={meetingFormRef} />
    </div>
  )
}

export default Contact
