import React, { useEffect, useState } from 'react'
import AdminHeader from '../Components/AdminHeader'
import { deleteUserAPI, getAllUsersAPI } from '../../services/allAPI'
import { toast } from 'react-toastify'

function ManageUser() {
  const [users, setUsers] = useState([])
  const [error, setError] = useState(null)

  console.log(error);
  

  const fetchUsers = async () => {
    const token = sessionStorage.getItem("token")

    if (!token) {
      toast.error("Unauthorized access")
      return
    }

    const reqHeader = { Authorization: `Bearer ${token}` }

    try {
      const result = await getAllUsersAPI(reqHeader)
      setUsers(result.data)
    } catch (error) {
      console.error(error)
      toast.error("Failed to load users")
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return
    try {
      const token = sessionStorage.getItem("token")
      const reqHeader = { Authorization: `Bearer ${token}` }
      await deleteUserAPI(id, reqHeader)
      setUsers(prev => prev.filter(u => u._id !== id))   // ✅ update users state
      toast.success("User deleted successfully")
    } catch (err) {
      console.error("Error deleting user", err)
      setError("Failed to delete user. Please try again.")
      toast.error("Failed to delete user")
    }
  }

  return (
    <>
      <AdminHeader />

      <div className="text-center py-10 bg-[#F5F5F5]">
        <h1 className="text-4xl font-bold text-[#4DB6AC]">Manage Users</h1>
        <p className="text-gray-600 mt-2">
          View, edit, and remove users from the platform.
        </p>
      </div>

      <div className="px-10 py-6">
        <div className="overflow-x-auto shadow-md rounded-lg">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-[#4DB6AC] text-white">
                <th className="py-3 px-4 text-left">#</th>
                <th className="py-3 px-4 text-left">Name</th>
                <th className="py-3 px-4 text-left">Email</th>
                <th className="py-3 px-4 text-left">Role</th>
                <th className="py-3 px-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.length > 0 ? users.map((user, index) => (
                <tr key={user._id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">{index + 1}</td>
                  <td className="py-3 px-4">{user.username}</td>
                  <td className="py-3 px-4">{user.email}</td>
                  <td className="py-3 px-4 capitalize">{user.role}</td>
                  <td className="py-3 px-4 text-center space-x-2">
                    {/* <button className="bg-[#4DB6AC] text-white px-3 py-1 rounded hover:bg-white hover:text-black border">
                      Edit
                    </button> */}
                    <button
                      onClick={() => handleDelete(user._id)}   // ✅ pass user._id
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="5" className="text-center py-5 text-gray-500">
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

export default ManageUser
