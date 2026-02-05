import React, { useEffect, useState } from 'react';
import { FaRegUser } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';

function Header() {
  const [token, setToken] = useState(null);
  const [username, setUsername] = useState("");
  const [profileImg, setProfileImg] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const storedToken = sessionStorage.getItem("token");
    const storedUser = sessionStorage.getItem("existingUser");

    if (storedToken) {setToken(storedToken);}
    if (storedUser) {
      const userObj = JSON.parse(storedUser);
      setUsername(userObj.username);
      setProfileImg(userObj.profile);
    }
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("existingUser");
    setToken(null);
    setUsername("");
    setProfileImg("");
    setDropdownOpen(false);
    navigate("/login");
  };

  return (
    <header className="grid grid-cols-3 p-3 bg-[#4DB6AC] w-full">
      {/* Logo */}
      <div className="flex items-center text-3xl">
        <img 
          src="https://www.shutterstock.com/image-vector/patient-assistance-vector-icon-style-260nw-323394764.jpg" 
          alt="CareBridge Logo" 
          width="50" 
          height="50" 
        />
        <h1 className="font-bold p-2 text-white">CareBridge</h1>
      </div>

      {/* Navigation */}
      <nav>
        <ul className="flex text-white font-bold text-lg">
          <li className="p-3"><Link to="/">Home</Link></li>
          <li className="p-3"><Link to="/aboutus">About Us</Link></li>
          <li className="p-3"><Link to="/bookcaregiver">Book Caregiver</Link></li>
          <li className="p-3"><Link to="/careers">Careers</Link></li>
          <li className="p-3"><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>

      {/* Right Section */}
      <div className="flex justify-end items-center relative">
        {!token ? (
          // Show login button if not logged in
          <Link to="/login">
            <button className="flex items-center font-bold text-white border border-black rounded px-3 py-2 ml-3 hover:bg-white hover:text-black">
              <FaRegUser className="mr-2"/>Login
            </button>
          </Link>
        ) : (
          // Show username + dropdown only when logged in
          <div className="relative inline-block text-left">
            <button 
              onClick={() => setDropdownOpen(!dropdownOpen)} 
              className="flex items-center space-x-2 bg-white text-black font-bold rounded px-3 py-2"
            >
              <img 
                src={profileImg || "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"} 
                alt="User" 
                className="w-8 h-8 rounded-full border border-gray-300" 
              />
              <span>{username || "User"}</span>
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-40 rounded-md bg-white shadow-lg z-10">
                
                <button 
                  onClick={handleLogout} 
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
