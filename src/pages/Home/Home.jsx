import React, { useRef } from "react";
import "./Home.scss";

import Header from "./components/Header/Header";
import TeacherList from "./components/TeacherList/TeacherList";
import Highlights from "./components/Highlights/Highlights";
import Support from "./components/Support/Support.jsx";
import MeetingForm from "../../components/MeetingForm/MeetingForm.jsx";
import Testimonals from "./components/Testimonials/Testimonials.jsx";
import ContactInfo from "../../components/ContactInfo/ContactInfo.jsx";
import Footer from "../../components/Footer/Footer";

function Home() {
  const meetingFormRef = useRef(null);

  const scrollToMeetingForm = () => {
    const offset = -120; // Adjust this value based on your navbar height
    const elementPosition = meetingFormRef.current.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset + offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  };

  return (
    <div className="home">
      <Header scrollToMeetingForm={scrollToMeetingForm}/>
      <TeacherList />
      <Highlights />
      <MeetingForm refProp={meetingFormRef} />
      <Support />
      <Testimonals />
      <ContactInfo scrollToMeetingForm={scrollToMeetingForm} />
      <Footer />
    </div>
  );
}

export default Home;
