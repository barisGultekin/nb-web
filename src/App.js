import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import './i18n';

import './styles/App.scss';

import Home from "./pages/Home/Home";
import Gallery from './pages/Gallery/Gallery';
import Support from './pages/Support/Support';
import Teachers from "./pages/Teachers/Teachers";
import Courses from "./pages/Courses/Courses"
import About from "./pages/Extras/About";
import Contact from "./pages/Contact/Contact";

import Login from "./pages/Login/Login";
import Profile from "./pages/Profile/Profile";
import Teacher from "./pages/Teacher/Teacher";

import Navbar from "./components/Navbar/Navbar";

import Privacy from './pages/Extras/Privacy';
import Terms from './pages/Extras/Terms';

export function App() {
  return (
    <Router>
      <Navbar />
      <div className="app">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/support" element={<Support />} />

          <Route path="/teachers" element={<Teachers />} />
          <Route path="/teachers/:selectedBranch" element={<Teachers />} />
          <Route path="/teacher/:teacherID" element={<Teacher />} />

          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:selectedBranch" element={<Courses />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          <Route path='/privacy' element={<Privacy />}/>
          <Route path='/terms' element={<Terms />}/>

          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
    </Router>
  )
}
