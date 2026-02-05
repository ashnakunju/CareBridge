import React from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { FaSearch } from 'react-icons/fa'
import { Link } from 'react-router-dom'

function LandingPage() {
  return (
    <>
        <Header/>
        <div style={{height:"500px"}} className='flex flex-col justify-center bg-[url(https://iprospectcheck.com/wp-content/uploads/2022/04/caregiver-background-checks-1.jpg)] bg-no-repeat bg-cover text-white'>
        <div className='w-full flex flex-col h-screen justify-center items-center' style={{height:"500px", background:"rgba(0,0,0,0.5)"}}>
          <h1 className='text-5xl font-bold text-center'>Compassion in Motion – <br></br>Connecting Patients with Trusted Caregivers</h1>
        <p>“Safe, reliable support when you need it most — connecting patients with trusted caregivers.”</p>
        <div className='mt-9 flex'>
          <Link to={"/bookcaregiver"}><button className='border bg-[#4DB6AC] p-3 cursor-pointer'>Book Caregiver Now</button></Link>
        </div>
        </div>
      </div>


      <div className='bg-[#F5F5F5]'>
        <h1 className='font-bold text-center text-3xl pt-15 text-[#4DB6AC]'>About Us</h1>
        <p className='text-center'>“We ensure safe, reliable assistance for patients in need of support.”</p>

        <p className='px-50 pt-12'>At CareBridge, we believe that every patient deserves compassionate support and reliable assistance. Our platform connects individuals in need with trusted caregivers who are dedicated to ensuring safety, comfort, and dignity. By blending technology with empathy, we make it simple for patients to access help, caretakers to manage their responsibilities, and families to feel reassured that their loved ones are in good hands. <Link to={"/aboutus"}><span className='text-blue-500'>Learn More</span></Link></p>
     
    

      <div>
        <h1 className='font-bold text-center text-3xl pt-15 text-[#4DB6AC]'>How it Works</h1>

        <div className='grid grid-cols-1 md:grid-cols-4 gap-8 py-10 pt-12'>
         
          <div className='flex flex-col items-center'>
          <span className='bg-black text-white flex items-center justify-center font-bold text-3xl' style={{width:"50px", height:"50px", borderRadius:"50%"}}>1</span>
          <h1 className='text-2xl'>Register/Login</h1>
          <p className="">
          Create your account or log in securely.
        </p>
        </div>

         <div className='flex flex-col items-center'>
        <span className='bg-black  text-white flex items-center justify-center font-bold text-3xl' style={{width:"50px", height:"50px", borderRadius:"50%"}}>2</span>
          <h1 className='text-2xl'>Book Caregiver</h1>
          <p className="">
          Provide a caregiver based on your needs.
        </p>
        </div>

         <div className='flex flex-col items-center'>
        <span className='bg-black  text-white flex items-center justify-center font-bold text-3xl' style={{width:"50px", height:"50px", borderRadius:"50%"}}>3</span>
          <h1 className='text-2xl'>Caregiver Assists Patient</h1>
          <p className="">
          Receive safe, reliable support at home or hospital.
        </p>
        </div>


         <div className='flex flex-col items-center'>
        <span className='bg-black  text-white flex items-center justify-center font-bold text-3xl' style={{width:"50px", height:"50px", borderRadius:"50%"}}>4</span>
          <h1 className='text-2xl'>Service Completed + Feedback</h1>
          <p className="">
          Share feedback to improve trust and quality.
        </p>
        </div>


        </div>
      </div>


 
        
  <div className="max-w-6xl mx-auto text-center pt-15">
    <h2 className="text-3xl font-bold text-[#4DB6AC]">What Our Community Says</h2>
    <p className="text-gray-700 mb-10">Real experiences from patients and caregivers who trust CareBridge.</p>

   
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="bg-white shadow-md rounded-lg p-6">
        <p className="italic text-gray-600">“CareBridge made it so easy to find a caregiver when my father needed support.”</p>
        <h4 className="mt-4 font-semibold text-[#4DB6AC]">– Patient</h4>
      </div>
      <div className="bg-white shadow-md rounded-lg p-6">
        <p className="italic text-gray-600">“The platform helps me manage my bookings and stay connected with patients.”</p>
        <h4 className="mt-4 font-semibold text-[#FF8A65]">– Caretaker</h4>
      </div>
      <div className="bg-white shadow-md rounded-lg p-6">
        <p className="italic text-gray-600">“We felt reassured knowing our loved one was in safe hands.”</p>
        <h4 className="mt-4 font-semibold text-gray-700">– Family Member</h4>
      </div>
    </div>



      </div>
      </div>

  
     
        <Footer/>
    </>
  )
}

export default LandingPage