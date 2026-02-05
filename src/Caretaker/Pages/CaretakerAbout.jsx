import React from 'react'
import CaretakerHeader from '../Components/CaretakerHeader'
import CaretakerFooter from '../Components/CaretakerFooter'

function CaretakerAbout() {
  return (
    <>
    <CaretakerHeader/>
      <div style={{height:"500px"}} className='flex flex-col justify-center bg-[url(https://media.istockphoto.com/id/2062608146/photo/a-female-nurse-caregiver-holds-hands-to-encourage-and-comfort-an-elderly-woman-for-care-and.jpg?s=612x612&w=0&k=20&c=n7uLBlcJn8wWNlX-_6-4x0xmKZAJQTFEo4JTjZFdj4o=)] bg-no-repeat bg-cover text-white'>
        <div className='w-full flex flex-col h-screen justify-center items-center' style={{height:"500px", background:"rgba(0,0,0,0.5)"}}>
          <h1 className='text-5xl font-bold text-center'>About CareBridge</h1>
        <p>“Compassion in Motion – Connecting Patients with Trusted Caregivers.”</p>
      </div>
    </div>

    <div className='px-40 pt-20 text-center'>
      <p>At CareBridge, we believe every patient deserves compassionate support and reliable assistance. Our platform connects individuals in need with trusted caregivers, ensuring safety, comfort, and dignity.</p><br/>
      <p>CareBridge was founded to bridge the gap between patients and caregivers. We combine technology with empathy to make healthcare assistance simple, accessible, and trustworthy.</p>
    </div>

    <div>

  <div className="px-10 md:px-40 mt-16 mb-20">
      <h1 className="font-bold text-center text-3xl text-[#FF8A65] mb-8">
        Meet the People Behind CareBridge
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        
      
        <div className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition border">
          <img
            src="https://media.istockphoto.com/id/1289220545/photo/beautiful-woman-smiling-with-crossed-arms.jpg?s=612x612&w=0&k=20&c=qmOTkGstKj1qN0zPVWj-n28oRA6_BHQN8uVLIXg0TF8="
            alt="Ashna Kunju"
            className="w-24 h-24 mx-auto rounded-full mb-4 object-cover"
          />
          <h3 className="font-bold text-xl text-[#FF8A65]">Ashna Kunju</h3>
          <p className="text-gray-600 text-sm mt-1">Founder & Visionary</p>
          <p className="text-gray-700 text-sm mt-3">
            BTech Computer Science graduate, passionate about healthcare innovation and caregiver support.
          </p>
        </div>

        <div className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition border">
          <img
            src="https://photos.peopleimages.com/picture/202306/2851123-happy-young-business-man-looking-ready-for-the-day-while-working-on-a-computer-and-smiling-alone-at-work.-portrait-of-one-corporate-professional-looking-confident-and-successful-in-the-office-zoom_90.jpg"
            alt="Rahul Menon"
            className="w-24 h-24 mx-auto rounded-full mb-4 object-cover"
          />
          <h3 className="font-bold text-xl text-[#FF8A65]">Rahul Menon</h3>
          <p className="text-gray-600 text-sm mt-1">Operations Lead</p>
          <p className="text-gray-700 text-sm mt-3">
            Ensures smooth caregiver onboarding and hospital support services.
          </p>
        </div>

 
        <div className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition border">
          <img
            src="https://media.istockphoto.com/id/1705503967/photo/confident-businesswoman-in-modern-office.jpg?s=612x612&w=0&k=20&c=_f2sAtCUkBBgKK8oxDnzGs2CLvYBTN5jfOLl1glQ8yw="
            alt="Meera Joseph"
            className="w-24 h-24 mx-auto rounded-full mb-4 object-cover"
          />
          <h3 className="font-bold text-xl text-[#FF8A65]">Meera Joseph</h3>
          <p className="text-gray-600 text-sm mt-1">Community Manager</p>
          <p className="text-gray-700 text-sm mt-3">
            Dedicated to building trust and connecting families with verified caregivers.
          </p>
        </div>

      </div>
    </div>
  </div>


    <div className='border mx-40 mt-8'>
      <h1 className='font-bold text-center text-3xl pt-15 text-[#FF8A65]'>Our Mission</h1>
      <p className='text-center p-5'>At CareBridge, we believe every patient deserves compassionate support and reliable assistance. Our platform connects individuals in need with trusted caregivers, ensuring safety, comfort, and dignity.</p>
    </div>


     <div className='border mx-40 mt-8'>
      <h1 className='font-bold text-center text-3xl pt-15 text-[#FF8A65]'>Our Vision</h1>
      <p className='text-center p-5'>Our vision is to empower families with peace of mind and provide caregivers with a platform to serve with dignity.</p>
    </div>

<CaretakerFooter/>
  
    </>
  )
}

export default CaretakerAbout