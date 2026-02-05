import { Route, Routes } from 'react-router-dom'
import './App.css'
import LandingPage from './Common/Pages/LandingPage'
import React from 'react'
import Header from './Common/Components/Header'
import Auth from './Common/Pages/Auth'
import Book_Caregiver from './Users/Pages/Book_Caregiver'
import AboutUs from './Common/Pages/AboutUs'
import Contact from './Common/Pages/Contact'
import PNF from './Common/Pages/PNF'
import Bookings from './Caretaker/Pages/Bookings'
import Home from './Caretaker/Pages/Home'
import CaretakerAbout from './Caretaker/Pages/CaretakerAbout'
import CaretakerContact from './Caretaker/Pages/CaretakerContact'
import AdminHome from './Admin/Pages/AdminHome'
import ManageUser from './Admin/Pages/ManageUser'
import ManageCaretaker from './Admin/Pages/ManageCaretaker'
import ManageBooking from './Admin/Pages/ManageBooking'
import AdminAbout from './Admin/Pages/AdminAbout'
import Careers from './Users/Pages/Careers'
import { ToastContainer } from 'react-toastify'


function App() {
 
  return (
    <>
     
     <Routes>
     
     {/* common */}
      <Route path='/' element={<LandingPage/>}/>
      <Route path='/login' element={<Auth/>}/>
      <Route path='/register' element={<Auth register/>}/>
      <Route path='/aboutus' element={<AboutUs/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/pnf' element={<PNF/>}/>

      {/* users */}
      <Route path='/bookcaregiver' element={<Book_Caregiver/>}/>
      <Route path='/careers' element={<Careers/>}/>
      
      {/* Caretaker */}
      <Route path='/bookings' element={<Bookings/>}/>
      <Route path='/home' element={<Home/>}/>
      <Route path='/about' element={<CaretakerAbout/>}/>
      <Route path='/caretaker-contact' element={<CaretakerContact/>}/>
      {/* Admin */}

      <Route path="/admin_home" element={<AdminHome />} />
      <Route path='/admin_about' element={<AdminAbout/>}/>
      <Route path="/admin_users" element={<ManageUser />} />
      <Route path="/admin_caretakers" element={<ManageCaretaker />} />
      <Route path="/admin_bookings" element={<ManageBooking />} />

      

     </Routes>

     <ToastContainer
      position="top-center"
      autoClose={5000}
      theme="colored"
     />
    </>
  )
}

export default App
