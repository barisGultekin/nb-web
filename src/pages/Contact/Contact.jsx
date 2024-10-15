import React from 'react';
import "./Contact.scss";

import MeetingForm from '../../components/MeetingForm/MeetingForm';
import ContactInfo from '../../components/ContactInfo/ContactInfo';

function Contact() {
  return (
    <div className='contact-page'>
      <ContactInfo />
      <MeetingForm />
    </div>
  )
}

export default Contact