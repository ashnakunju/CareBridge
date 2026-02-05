import React, { useState } from 'react';
import Header from '../../Common/Components/Header';
import { registerCaretakerAPI } from '../../services/allAPI';


function Careers() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    experience: '',
    availability: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await registerCaretakerAPI(formData);
      alert(result.data.message); // "Caretaker application submitted"
      setFormData({ username: '', email: '', password: '', experience: '', availability: '' });
    } catch (err) {
      alert("Error submitting application");
      console.error(err);
    }
  };

  return (
    <>
      <Header/>
      <div className="text-center py-10">
        <h1 className="text-4xl font-bold text-[#4DB6AC]">Apply as Caretaker</h1>
        <p className="text-gray-600 mt-2">Join CareBridge as a verified caretaker.</p>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="bg-white shadow-md rounded-lg p-8">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <input name="username" value={formData.username} onChange={handleChange} placeholder="Full Name" className="w-full border rounded px-4 py-2"/>
            <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" className="w-full border rounded px-4 py-2"/>
            <input name="password" type="password" value={formData.password} onChange={handleChange} placeholder="Password" className="w-full border rounded px-4 py-2"/>
            <textarea name="experience" value={formData.experience} onChange={handleChange} placeholder="Experience" className="w-full border rounded px-4 py-2"/>
            <input name="availability" value={formData.availability} onChange={handleChange} placeholder="Availability" className="w-full border rounded px-4 py-2"/>
            <button type="submit" className="bg-[#4DB6AC] text-white px-6 py-2 rounded">Submit Application</button>
          </form>
        </div>
      </div>
    </>
  );
}

export default Careers;
