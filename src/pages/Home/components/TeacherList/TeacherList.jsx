import React from 'react'
import Button from "src/components/ui/Button/Button.jsx";
import TeacherCard from "src/components/TeacherCard/TeacherCard.jsx";
import { teachers } from "src/mockData.js"; 

const TeacherList = () => {
  return (
    <div className="teacher-list">
        <div className="header">
            <div className="wrapper">
                <h1>Our Team</h1>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna</p>
            </div>
            <Button text={"Make An Appointment"}/>
        </div>
        <div className="teachers-grid">
            {teachers.map((teacher) => <TeacherCard key={teacher._id} teacher={teacher} />)}
        </div>
    </div>
  )
}

export default TeacherList
