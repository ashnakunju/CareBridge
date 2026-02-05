import React, { useEffect, useState } from 'react';
import AdminHeader from '../Components/AdminHeader';
import { getCaretakersAPI, updateCaretakerStatusAPI } from '../../services/allAPI';

function ManageCaretaker() {
  const [caretakers, setCaretakers] = useState([]);

 useEffect(() => {
  const fetchCaretakers = async () => {
    try {
      const token = sessionStorage.getItem("token"); // assuming you store JWT here
      // console.log(token);
      
      const reqHeader = {
        "Authorization": `Bearer ${token}`
      };
      const result = await getCaretakersAPI(reqHeader);
      setCaretakers(result.data || []);
    } catch (err) {
      console.error("Error fetching caretakers", err);
      setCaretakers([]); // prevent crash
    }
  };
  fetchCaretakers();
}, []);


 const updateStatus = async (id, status) => {
  try {
    const token = sessionStorage.getItem("token");
    console.log(token);
    
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    };
    await updateCaretakerStatusAPI(id, { status }, reqHeader);
    setCaretakers(prev =>
      prev.map(c => c._id === id ? { ...c, status } : c)
    );
  } catch (err) {
    console.error("Error updating status", err);
  }
};

  return (
    <>
      <AdminHeader/>
      <div className="text-center py-10 bg-[#F5F5F5]">
        <h1 className="text-4xl font-bold text-[#4DB6AC]">Manage Caretakers</h1>
        <p className="text-gray-600 mt-2">Approve or reject caretaker registrations.</p>
      </div>

      <div className="px-10 py-6">
        <div className="overflow-x-auto bg-white shadow-md rounded-lg">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-[#4DB6AC] text-white">
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {caretakers.map(c => (
                <tr key={c._id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">{c.username}</td>
                  <td className="py-3 px-4">{c.email}</td>
                  <td className="py-3 px-4">{c.status}</td>
                  <td className="py-3 px-4 text-center space-x-2">
                    {c.status === "pending" && (
                      <>
                        <button onClick={() => updateStatus(c._id, "approved")} className="bg-[#4DB6AC] text-white px-3 py-1 rounded">Approve</button>
                        <button onClick={() => updateStatus(c._id, "rejected")} className="bg-red-500 text-white px-3 py-1 rounded">Reject</button>
                      </>
                    )}
                    {c.status === "approved" && (
                      <button onClick={() => updateStatus(c._id, "suspended")} className="bg-yellow-500 text-white px-3 py-1 rounded">Suspend</button>
                    )}
                    {c.status === "rejected" && (
                      <button onClick={() => updateStatus(c._id, "pending")} className="bg-blue-500 text-white px-3 py-1 rounded">Reconsider</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default ManageCaretaker;
