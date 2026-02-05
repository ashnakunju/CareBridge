import React from 'react'
import { Link } from 'react-router-dom'
import AdminHeader from '../Components/AdminHeader'

function AdminHome() {
  return (
    <>
    <AdminHeader/>
        <div className="text-center py-10 bg-[#F5F5F5]">
        <h1 className="text-4xl font-bold text-[#4DB6AC]">Welcome Admin</h1>
        <p className="text-gray-600 mt-2">
          Manage users, caretakers, and bookings from here.
        </p>
      </div>

   
      <div className="ms-130">
        <div className="bg-[#4DB6AC] text-white rounded-lg p-6 text-center" style={{width:"500px"}}>
          <h3 className="text-xl font-bold">Manage Users</h3>
          <Link to={"/admin_users"} className="block mt-3 bg-white text-[#4DB6AC] px-4 py-2 rounded">
            Go to Users
          </Link>
        </div><br/>

        <div className="bg-[#FF8A65] text-white rounded-lg p-6 text-center" style={{width:"500px"}}>
          <h3 className="text-xl font-bold">Manage Caretakers</h3>
          <Link to={"/admin_caretakers"} className="block mt-3 bg-white text-[#FF8A65] px-4 py-2 rounded">
            Go to Caretakers
          </Link>
        </div><br/>

        <div className="bg-[#4DB6AC] text-white rounded-lg p-6 text-center" style={{width:"500px"}}>
          <h3 className="text-xl font-bold">Manage Bookings</h3>
          <Link to={"/admin_bookings"} className="block mt-3 bg-white text-[#4DB6AC] px-4 py-2 rounded">
            Go to Bookings
          </Link>
        </div>
      </div>
    </>
  )
}

export default AdminHome