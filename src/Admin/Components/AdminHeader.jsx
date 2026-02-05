import React from 'react'
import { Link } from 'react-router-dom'
import { FaRegUser } from "react-icons/fa";


function AdminHeader() {
  return (
    <>
      <div className='grid grid-cols-3 p-3 bg-[#4DB6AC] w-full'>
        {/* logo */}
        <div className='flex items-center text-3xl'>
            <img src='https://www.shutterstock.com/image-vector/patient-assistance-vector-icon-style-260nw-323394764.jpg' width={"50px"} height={"50px"}/>
            <h1 className='font-bold p-2 text-white'>CareBridge</h1>
        </div>

        <div>
          <ul className='flex text-white font-bold text-lg'>
                <li className='p-3'><Link to={"/admin_home"}>Home</Link></li>
                <li className='p-3'><Link to={"/admin_about"}>About Us</Link></li>
                <li className='p-3'><Link to={"/admin_users"}>Users</Link></li>
                <li className='p-3'><Link to={"/admin_caretakers"}>Caretakers</Link></li>
                <li className='p-3'><Link to={"/admin_bookings"}>Bookings</Link></li>
            </ul>
        </div>

        <div className='flex justify-end'>
            <Link to={"/login"}><button className='flex justify-between font-bold items-center text-white border border-black rounded px-3 py-2 ms-3 hover:bg-white hover:text-black'><FaRegUser className='me-2'/>Login</button></Link>
        </div>

         
            
        </div>
    </>
  )
}

export default AdminHeader