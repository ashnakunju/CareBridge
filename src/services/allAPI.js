import commonAPI from "./commonAPI"
import SERVERURL from "./serverURL"

//register
export const registerAPI = async(reqBody)=>{
    return await commonAPI("POST", `${SERVERURL}/register`,reqBody)
}

//login
export const loginAPI = async(reqBody)=>{
    return await commonAPI("POST", `${SERVERURL}/login`,reqBody)
}

//booking
export const BookingsAPI = async(reqBody, reqHeader)=>{
    return await commonAPI("POST", `${SERVERURL}/bookings`,reqBody,reqHeader)
}

//getUpcomingBookings
export const getUpcomingBookingsAPI = async(reqHeader)=>{
    return await commonAPI("GET", `${SERVERURL}/bookings/upcoming`,{},reqHeader)
}

export const getFinishedBookingsAPI = async(reqHeader)=>{
    return await commonAPI("GET", `${SERVERURL}/bookings/finished`,{},reqHeader)
}

// Update booking status (e.g., mark finished) 
export const updateBookingAPI = async (bookingId, status, reqHeader) => { 
    return await commonAPI( "PUT", `${SERVERURL}/bookings/${bookingId}`, { status }, reqHeader ) }



// Caretaker registration (Career page) 
export const registerCaretakerAPI = async (reqBody) => {
     return await commonAPI("POST", `${SERVERURL}/caretakers/register`, reqBody); }; 
     
// Admin: get all caretakers 
export const getCaretakersAPI = async (reqHeader) => { 
     return await commonAPI("GET", `${SERVERURL}/caretakers`, {}, reqHeader); }; 
// // Admin: update caretaker status (approve/reject/suspend/reconsider) 
export const updateCaretakerStatusAPI = async (id, reqBody, reqHeader) => { 
     return await commonAPI("PUT", `${SERVERURL}/caretakers/${id}/status`, reqBody, reqHeader); }; 
// // User: get approved caretakers 
export const getApprovedCaretakersAPI = async () => { 
     return await commonAPI("GET", `${SERVERURL}/caretakers/approved`, {}); };

// Admin: get all users
export const getAllUsersAPI = async (reqHeader) => {
  return await commonAPI("GET",`${SERVERURL}/admin/users`,{},reqHeader);};

// Get all bookings (Admin)
export const getBookingsAPI = async (reqHeader) => {
  return await commonAPI("GET", `${SERVERURL}/all-bookings`, {}, reqHeader);
};

// services/allAPI.js
export const deleteBookingAPI = async (id, reqHeader) => {
  return await commonAPI("DELETE", `${SERVERURL}/delete-bookings/${id}`, {}, reqHeader);
};


// services/allAPI.js
export const deleteUserAPI = async (id, reqHeader) => {
  return await commonAPI("DELETE", `${SERVERURL}/delete-users/${id}`, {}, reqHeader);
};
