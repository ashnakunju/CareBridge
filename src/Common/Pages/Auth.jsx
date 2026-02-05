import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { GoEye } from "react-icons/go";
import { GoEyeClosed } from "react-icons/go";
import { FaCircleUser } from "react-icons/fa6";
import { loginAPI, registerAPI } from '../../services/allAPI';
import { toast } from 'react-toastify';

function Auth({register}) {
  const [viewpassword, setviewpassword] =useState()
  const [userDetails, setUserDetails] = useState({
    username:"",
    email:"",
    password:""
  })
  console.log(userDetails);
  
  const navigate = useNavigate()

  const handleregister = async() =>{
    const {username,email,password} = userDetails
    if(!username || !email || !password){
      toast.info("Fill the Form Completely")
    }else{
      const result = await registerAPI(userDetails)
      console.log(result);
      if(result.status == 200){
        toast.success("registered successfully")
        setUserDetails({
          username:"",
          email:"",
          password:""
        })
        navigate("/login")
      }else if(result.status==404){
        toast.warning(result.response.data)
        setUserDetails({
          username:"",
          email:"",
          password:""
        })
      }else{
        toast.error("something went wrong")
      }
    }
  }


const handleLogin = async () => {
  const { email, password } = userDetails

  if (!email || !password) {
    toast.info("Fill the Form Completely")
    return
  }

  try {
    const result = await loginAPI({ email, password })
    console.log(result)

    if (result.status === 200) {
      const { existingUser, token } = result.data

      toast.success("Login successfully")

      // ✅ Store data consistently
      sessionStorage.setItem("token", token)
      sessionStorage.setItem("role", existingUser.role)
      sessionStorage.setItem("existingUser", JSON.stringify(existingUser))

      setUserDetails({ username: "", email: "", password: "" })

      // ✅ Role-based redirect
      if (existingUser.role === "admin") {
        navigate("/admin_home")
      } else if (existingUser.role === "caretaker") {
        navigate("/home")
      } else {
        navigate("/")
      }
    }
  } catch (error) {
    if (error.response?.status === 404) {
      toast.warning(error.response.data)
    } else if (error.response?.status === 401) {
      toast.warning(error.response.data)
    } else {
      toast.error("Something went wrong")
    }
  }
}


//   const handleLogin = async()=>{
//     const {email,password} = userDetails
//     if(!email || !password){
//       toast.info("Fill the Form Completely")
//   }else{
//     const result= await loginAPI(userDetails)
//     console.log(result);
//     if(result.status == 200){
//         toast.success("Login successfully")
//         sessionStorage.setItem("existingUser",JSON.stringify( result.data.existingUser))
//         sessionStorage.setItem("token", result.data.token)
//         // sessionStorage.setItem("role", existingUser.role)

//         setUserDetails({
//           username:"",
//           email:"",
//           password:""
//         })
//         navigate("/")
//       }else if(result.status==404){
//         toast.warning(result.response.data)
//         setUserDetails({
//           username:"",
//           email:"",
//           password:""
//         })
//       }else if(result.status == 401){
//         toast.warning(result.response.data)
//       }
//       else{
//         toast.error("something went wrong")
//         setUserDetails({
//           username:"",
//           email:"",
//           password:""
//         })
//       }
//   }
// }

  return (
    <>
      <div className='w-full min-h-screen flex justify-center items-center flex-col bg-[url("https://png.pngtree.com/thumb_back/fh260/background/20220106/pngtree-senior-woman-holding-hands-with-caretaker-chair-respect-women-photo-image_7813782.jpg")] bg-cover bg-center'>
        <div className='p-10'>
          <h1 className='text-3xl font-bold text-center text-[#4DB6AC]'>CareBridge</h1>
          <div style={{width: "400px"}} className='bg-[#4DB6AC] text-white p-5 flex flex-col my-5 justify-center items-center'>
            <div style={{width: "100px", height:"100px", borderRadius:"50%"}} className='border mb-3 flex justify-center items-center'>
              <FaCircleUser  className='text-6xl'/>
            </div>
            <h1 className='text-2xl'>{register? "Register" : "Login"}</h1>

            <form action="">
              {register && <div className='my-5'>
                <label htmlFor=''>Username</label>
                <input value={userDetails?.username} onChange={(e)=>setUserDetails({...userDetails,username:e.target.value})} type='text' placeholder='Username' className='bg-white p-2 w-full rounded mt-2 placeholder-gray-500 text-black'/>
              </div>}

              <div className='my-5'>
                <label htmlFor=''>Email</label>
                <input value={userDetails?.email} onChange={(e)=>setUserDetails({...userDetails,email:e.target.value})}  type='email' placeholder='email' className='bg-white p-2 w-full rounded mt-2 placeholder-gray-500 text-black'/>
              </div>

              <div className='mt-5'>
                <label htmlFor=''>Password</label>
                <div className='flex items-center'>
                  <input value={userDetails?.password} onChange={(e)=>setUserDetails({...userDetails,password:e.target.value})}   type={viewpassword? 'text': 'password'} placeholder='Password' className='bg-white p-2 w-full rounded mt-2 placeholder-gray-500 text-black'/>
                {viewpassword? <GoEye onClick={() => setviewpassword(!viewpassword)} className='text-gray-500 cursor-pointer mt-2' style={{marginLeft:"-30px"}}/> :
                <GoEyeClosed onClick={() => setviewpassword(!viewpassword)} className='text-gray-500 cursor-pointer mt-2'  style={{marginLeft:"-30px"}}/>}
                </div>
              </div>

              <div className='mt-2'>
                <p className='text-xs text-orange-800'>*Never share your password with others</p>
              </div>

              <div className='mt-4'>
                {register ? <button onClick={handleregister} type='button' className='bg-green-700 p-2 w-full rounded'>Register</button> :
                <button onClick={handleLogin} type='button' className='bg-green-700 p-2 w-full rounded'>Login</button>}
              </div>
              
              <div>
                {/* google authentication */}
              </div>

              <div className='mt-3'>
                 {register ? <p>Are you Alredy a user <Link className='text-blue-900' to={"/Login"}>Login</Link></p>:
                 <p>Are you a new user? <Link className='text-blue-900' to={"/register"}>Register</Link></p>}
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

export default Auth