import React from 'react'
import { FaFacebook, FaInstagram, FaLinkedinIn, FaPhoneSquareAlt, FaTwitterSquare } from 'react-icons/fa'
import { Link } from 'react-router-dom'

function CaretakerFooter() {
  return (
    <div className="bg-[#FF8A65] text-white py-10 mt-10">
  <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">

    <div>
      <h3 className="text-xl font-bold mb-4">CareBridge</h3>
      <p className="text-sm">
        CareBridge connects patients with trusted caregivers, ensuring safe, reliable, and compassionate support.
      </p>
    </div>

    <div>
      <h3 className="text-xl font-bold mb-4">Quick Links</h3>
      <ul className="space-y-2 text-sm">
        <li>Privacy Policy</li>
        <li>Terms & Conditions</li>
        <li><Link to={"/contact"}>Contact Us</Link></li>
      </ul>
    </div>

  
    <div>
      <h3 className="text-xl font-bold mb-4">Emergency Helpline</h3>
      <p className="text-sm flex gap-2"><FaPhoneSquareAlt /> +91 1800-000-123</p>
      <p className="text-sm">Available 24/7 for urgent support</p>
    </div>

   
    <div>
      <h3 className="text-xl font-bold mb-4">Connect With Us</h3>
      <div className="flex gap-4 mb-4">
        <div><FaFacebook /></div>
        <div><FaInstagram /></div>
        <div><FaLinkedinIn /></div>
        <div><FaTwitterSquare /></div>
      </div>
      
    </div>
  </div>


  <div className="text-center text-xs mt-8 border-t border-white pt-4">
    © 2025 CareBridge. All rights reserved.
  </div>
</div>
  )
}

export default CaretakerFooter