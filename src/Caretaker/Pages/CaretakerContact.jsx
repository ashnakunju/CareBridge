import React from 'react'
import CaretakerHeader from '../Components/CaretakerHeader'
import CaretakerFooter from '../Components/CaretakerFooter'

function CaretakerContact() {
  return (
    <>
    <CaretakerHeader/>
        <div className="py-16 px-6 md:px-20">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-[#FF8A65]">Get in Touch</h2>
        <p className=" max-w-2xl mx-auto">
          We’re here to support you with caregiver bookings and hospital visit assistance.
        </p>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
     
        <div className="bg-white shadow-md rounded-lg p-8">
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="border rounded px-4 py-2 w-full "
            />
            <input
              type="email"
              placeholder="Your Email"
              className="border rounded px-4 py-2 w-full"
            />
            <select className="border rounded px-4 py-2 w-full">
              <option>Select Subject</option>
              <option>Booking Inquiry</option>
              <option>Caregiver Support</option>
              <option>General Question</option>
            </select>
            <textarea
              placeholder="Your Message"
              rows="4"
              className="border rounded px-4 py-2 w-full "
            ></textarea>
            <button
              type="button"
              className="bg-[#FF8A65] border px-6 py-2 rounded hover:bg-white"
            >
              Send Message
            </button>
          </form>
        </div>

        

          {/* Optional Map Embed */}
          <div className="mt-6">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62827.69348946637!2d76.33981220185063!3d10.20249936771498!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080665e0bb9959%3A0x19b75e6b4e671ef1!2sAngamaly%2C%20Kerala!5e0!3m2!1sen!2sin!4v1763575135376!5m2!1sen!2sin" width="100%" height="450" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
          </div>
        </div>
      </div>
      <CaretakerFooter/>
    </>
  )
}

export default CaretakerContact