import React, { useRef } from 'react'
import './Contact.scss'

import MeetingForm from '../../components/MeetingForm/MeetingForm'
import ContactInfo from '../../components/ContactInfo/ContactInfo'
import Footer from '../../components/Footer/Footer'

import { scrollToElement } from 'src/hooks/useScroll.js'

function Contact() {
  const meetingFormRef = useRef(null)

  return (
    <div className="contact-page">
      <ContactInfo
        scrollToMeetingForm={() => scrollToElement(meetingFormRef)}
      />
      <MeetingForm refProp={meetingFormRef} />
      <Footer />
    </div>
  )
}

export default Contact
