// import React from "react";
// import Navbar from "./components/Navbar";
// import NotificationBar from "./components/NotificationBar";
// import { Routes, Route, Link } from 'react-router-dom'
// import Signup from './pages/Signup'
// import Login from './pages/Login'
// import StudentDashboard from './pages/dashboards/StudentDashboard'
// import FacultyDashboard from './pages/dashboards/FacultyDashboard'
// import DeanDashboard from './pages/dashboards/DeanDashboard'
// import UserDashboard from './pages/dashboards/UserDashboard'

// const App = () => {
//   return (
//     <div className="min-h-screen bg-gray-100 container">
//       <Navbar />
//       <NotificationBar />
//       <main className="p-10 text-center">
//         <h1 className="text-3xl font-bold text-gray-800">
//           🚀 Real-Time Notifications (MERN + MongoDB Atlas)
//         </h1>
//         <p className="mt-3 text-gray-600">
//           Update the notification in MongoDB Atlas, and see it appear instantly!
//         </p>
//       </main>
//        <nav className="nav">
//         <Link to="/">Login</Link>
//         <Link to="/signup">Signup</Link>
//       </nav>
//       <Routes>
//         <Route path='/' element={<Login/>} />
//         <Route path='/signup' element={<Signup/>} />
//         <Route path='/student' element={<StudentDashboard/>} />
//         <Route path='/faculty' element={<FacultyDashboard/>} />
//         <Route path='/dean' element={<DeanDashboard/>} />
//         <Route path='/user' element={<UserDashboard/>} />
//       </Routes>
//     </div>
//   );
// };

// export default App;

import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Hero from "./pages/Hero";
import Services from "./pages/Services";
import OpenNavigation from "./pages/OpenNavigation";
import About from "./pages/About";
import Portfolio from "./pages/Portfolio";
import AboutUs from "./pages/AboutUs";
import FilmProduction from "./pages/FilmProduction";
import Contact from "./pages/Contact";
import ArtCuration from "./pages/ArtCuration";
import Branding from "./pages/Branding";
import Home from "./pages/Home";



const App = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/hero" element={<Hero/>} />
        <Route path="/service" element={<Services/>} />
        <Route path="/navigation" element={<OpenNavigation/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/portfolio" element={<Portfolio/>} />
        <Route path="/aboutUs" element={<AboutUs/>} />
        <Route path="/filmProduction" element={<FilmProduction/>} />
        <Route path="/Contact" element={<Contact/>} />
        <Route path="/ArtCuration" element={<ArtCuration/>} />
        <Route path="/Branding" element={<Branding/>} />
        
      </Routes>
    </div>
  );
};

export default App;