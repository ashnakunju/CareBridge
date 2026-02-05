import React from "react";
import CaretakerHeader from "../Components/CaretakerHeader";

function CaretakerDashboard() {
  return (
    <>
      <CaretakerHeader />

     
      <div className="text-center py-10 bg-[#F5F5F5]">
        <h1 className="text-4xl font-bold text-[#FF8A65]">Welcome Caretaker</h1>
        <p className="text-gray-600 mt-2">
          Welcome back! Manage your bookings, profile, and messages here.
        </p>
      </div>

     
   
        <div className="bg-[#FF8A65] text-white rounded-lg p-6 text-center">
          <h3 className="text-xl font-bold">My Bookings</h3>
          <p className="mt-2">View and manage all your bookings.</p>
          <a href="/bookings" className="inline-block mt-4 bg-white text-[#4DB6AC] px-4 py-2 rounded hover:bg-gray-200">
            Go to Bookings
          </a>
        
      </div>

      

    </>
  );
}

export default CaretakerDashboard;
