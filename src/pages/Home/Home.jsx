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

    const scrollToMeetingForm = () => meetingFormRef.current.scrollIntoView();

    return (
        <div className="home">
            <Header />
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
