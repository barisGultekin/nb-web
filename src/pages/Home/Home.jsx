import React from "react";
import "./Home.scss";

import Header from "./components/Header/Header";
import TeacherList from "./components/TeacherList/TeacherList";
import Features from "./components/Features/Features";
import BuT from "./components/BuT/BuT";
import MeetingForm from "../../components/MeetingForm/MeetingForm.jsx";
import Testimonals from "./components/Testimonials/Testimonials.jsx";
import ContactInfo from "../../components/ContactInfo/ContactInfo.jsx";
import Footer from "../../components/Footer/Footer";

function Home() {
  return (
    <div className="home">
      <Header />
      <TeacherList />
      <Features />
      <BuT />
      <MeetingForm />
      <Testimonals />
      <ContactInfo />
      <Footer />
    </div>
  );
}

export default Home;
