import React, { useEffect, useState } from 'react'
import Header from '../../Common/Components/Header'
import Footer from '../../Common/Components/Footer'
import { toast } from 'react-toastify'
import {
  BookingsAPI,
  getApprovedCaretakersAPI
} from '../../services/allAPI'

function Book_Caregiver() {

  const [caregivers, setCaregivers] = useState([])
  const [openForm, setOpenForm] = useState(false)
  const [selectedCaregiver, setSelectedCaregiver] = useState(null)

  const [token, setToken] = useState("")
  const [role, setRole] = useState("")

  const [formData, setFormData] = useState({
    patientName: "",
    age: "",
    hospitalName: "",
    duration: "",
    notes: ""
  })

  /* ✅ Load token & role correctly */
  useEffect(() => {
    const storedToken = sessionStorage.getItem("token")
    const storedUser = sessionStorage.getItem("existingUser")

    if (storedToken) {
      setToken(storedToken)
    }

    if (storedUser) {
      const parsedUser = JSON.parse(storedUser)
      setRole(parsedUser.role)
    }
  }, [])

  /* ✅ Fetch approved caretakers */
  useEffect(() => {
    const fetchCaretakers = async () => {
      try {
        const result = await getApprovedCaretakersAPI()
        setCaregivers(result.data)
      } catch (error) {
        console.log(error);
        
        toast.error("Failed to load caretakers")
      }
    }
    fetchCaretakers()
  }, [])

  const resetForm = () => {
    setFormData({
      patientName: "",
      age: "",
      hospitalName: "",
      duration: "",
      notes: ""
    })
  }

  const handleBookings = async () => {

    if (!token) {
      toast.error("Please login to book a caregiver")
      return
    }

    // if (role !== "patient") {
    //   toast.error("Only patients can book caregivers")
    //   return
    // }

    const { patientName, age, hospitalName, duration, notes } = formData

    if (!patientName || !age || !hospitalName || !duration || !notes) {
      toast.info("Fill all fields")
      return
    }

    const reqBody = {
      caregiverId: selectedCaregiver._id,
      patientName,
      age: Number(age),
      hospitalName,
      duration,
      notes
    }

    const reqHeader = {
      Authorization: `Bearer ${token}`
    }

    try {
      const result = await BookingsAPI(reqBody, reqHeader)

      if (result.status === 200) {
        toast.success(`Caregiver ${selectedCaregiver.username} booked successfully`)
        resetForm()
        setOpenForm(false)
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Booking failed")
    }
  }

  return (
    <>
      <Header />

      <h1 className="font-bold text-center text-3xl pt-10 text-[#4DB6AC]">
        Book a Caregiver
      </h1>
      <p className="text-center text-gray-600">
        Choose from admin-approved caregivers
      </p>

      {/* Caregiver Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 m-10">
        {caregivers.length > 0 ? caregivers.map(caregiver => (
          <div key={caregiver._id} className="border rounded-lg p-5 shadow-md">

            <img
              src="https://cdn-icons-png.flaticon.com/512/3774/3774299.png"
              className="w-full h-56 object-cover rounded"
              alt="Caregiver"
            />

            <p><b>Name:</b> {caregiver.username}</p>
            <p><b>Email:</b> {caregiver.email}</p>
            <p><b>Experience:</b> {caregiver.caretakerDetails?.experience || "N/A"}</p>
            <p><b>Availability:</b> {caregiver.caretakerDetails?.availability || "N/A"}</p>

            <div className="text-center mt-5">
              <button
                className="border px-4 py-2 bg-[#4DB6AC] text-white rounded hover:bg-[#FF8A65]"
                onClick={() => {
                  setSelectedCaregiver(caregiver)
                  setOpenForm(true)
                }}
              >
                Book Now
              </button>
            </div>
          </div>
        )) : (
          <p className="text-center col-span-3 text-gray-500">
            No approved caretakers available
          </p>
        )}
      </div>

      {/* Booking Modal */}
      {openForm && selectedCaregiver && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-8 w-96">

            <h2 className="text-2xl font-bold text-[#4DB6AC] mb-2">
              Patient Details
            </h2>
            <p className="text-sm text-gray-500 mb-4">
              Caregiver: {selectedCaregiver.username}
            </p>

            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault()
                handleBookings()
              }}
            >

              <input
                type="text"
                placeholder="Patient Name"
                className="w-full border rounded px-3 py-2"
                value={formData.patientName}
                onChange={(e) =>
                  setFormData({ ...formData, patientName: e.target.value })
                }
              />

              <input
                type="number"
                placeholder="Age"
                className="w-full border rounded px-3 py-2"
                value={formData.age}
                onChange={(e) =>
                  setFormData({ ...formData, age: e.target.value })
                }
              />

              <input
                type="text"
                placeholder="Hospital Name"
                className="w-full border rounded px-3 py-2"
                value={formData.hospitalName}
                onChange={(e) =>
                  setFormData({ ...formData, hospitalName: e.target.value })
                }
              />

              <select
                className="w-full border rounded px-3 py-2"
                value={formData.duration}
                onChange={(e) =>
                  setFormData({ ...formData, duration: e.target.value })
                }
              >
                <option value="">Select Duration</option>
                <option>1 hour</option>
                <option>2 hours</option>
                <option>Half day (4 hrs)</option>
                <option>Full day (8 hrs)</option>
              </select>

              <textarea
                placeholder="Condition / Notes"
                className="w-full border rounded px-3 py-2"
                rows="3"
                value={formData.notes}
                onChange={(e) =>
                  setFormData({ ...formData, notes: e.target.value })
                }
              />

              <div className="flex justify-between">
                <button
                  type="submit"
                  className="bg-[#4DB6AC] text-white px-4 py-2 rounded"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  className="bg-gray-400 text-white px-4 py-2 rounded"
                  onClick={() => setOpenForm(false)}
                >
                  Cancel
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      <Footer />
    </>
  )
}

export default Book_Caregiver
