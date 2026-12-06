import React, { useState, useContext } from 'react'
import { routeGuardContext } from '../contextAPI/GuardContext'
import { FaEyeSlash, FaUser } from "react-icons/fa";
import { FaEye } from "react-icons/fa";
import { ToastContainer, toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import { loginAPI, registerAPI, googleLoginAPI } from '../services/allAPI';

import { GoogleLogin } from '@react-oauth/google';

function Auth({insideRegister}) {
const { setRole, setAuthorised } = useContext(routeGuardContext)
   const[viewPassword,setViewpassword]=useState(false)
   const navigate=useNavigate();
  // 1. register cheyyan first value stored in react state
  const[userDetails,setUserDetails]=useState({
    username:"",
    email:"",
    password:""
  })
console.log(userDetails)
// login details
const[loginDetails,setLoginDetails]=useState({
  email:"",
  password:""
})

  // 2.value kittan input fieldil onchange,value kodukkanm
 // 3.registerfunction(alrt varan toastify use)
 const handleRegister=async(e)=>
 {
  e.preventDefault()
  const {email,username,password}=userDetails
  if(email && username && password)
  {
    try
    {
      const result=await registerAPI(userDetails)
      console.log(result.data)
    
    if(result.status===200 || result.status===201)
    {
      toast.success("Registration Successfull")
      setUserDetails({username:"",email:"",password:""})

      setTimeout(()=>
    {
      navigate('/login')
    },1500);
    }
    }
    
   catch(err)
{
  console.log(err);
  console.log(err.response?.status);

  if(err.response?.status === 409)
  {
    toast.error("User already registered");
    setUserDetails({username:"",email:"",password:""})
  }
  else {
    toast.error("Registration failed");
    setUserDetails({username:"",email:"",password:""})
  }
}
  }
  else{
    toast.info("please fill the form completely!!!")
    setUserDetails({username:"",email:"",password:""})
  }
 }
const handleLogin=async(e)=>
{
  e.preventDefault();
  const{email,password}=loginDetails
  if(email && password)
  {
     try{
    const result=await loginAPI(loginDetails);
    if(result.status===200 || result.status===201)
    {
      toast.success("Login successfull")
      // save jwt token and save user details
      sessionStorage.setItem("token",result.data.token)
      sessionStorage.setItem("user",JSON.stringify(result.data.user))
      
      sessionStorage.setItem("role", result.data.user.role)

setRole(result.data.user.role)
setAuthorised(true)
      if(result.data.user.role ==="admin")
{

sessionStorage.setItem("adminToken",result.data.token)
  console.log(JSON.parse(sessionStorage.getItem("admin")))
  sessionStorage.setItem("admin",JSON.stringify(result.data.user))
}
      setTimeout(()=>
      {
        if(result.data.user.role=== "admin")
        {
          navigate("/admin/home")
        }
        else{
          navigate('/')
        }
      },1500)
    }
  }
  catch(err)
  {
    console.log(err)
  if (err.response?.status === 404) {
        toast.error("User not found")
      } else if (err.response?.status === 401) {
        toast.error("Invalid password")
      } else if (err.response?.status === 400) {
        toast.warning("Please fill all fields")
      } else {
        toast.error("Something went wrong")
      }
    }
  }

 else{
  toast.info("Please fill the form completely!!!")
 }
}
// google authentication
const handleGoogleLogin=async(credentialResponse)=>
{
  try{
const credential=credentialResponse.credential
const reqBody = 
{
  credential:credential
}
const result= await googleLoginAPI(reqBody)
if(result.status === 200)
{
  toast.success("Google Login successful")
  sessionStorage.setItem("token",result.data.token)
  sessionStorage.setItem("user",JSON.stringify(result.data.user))
  console.log("Google User:", result.data.user)
console.log("Google Picture:", result.data.user.picture)
  sessionStorage.setItem("role", result.data.user.role)

setRole(result.data.user.role)
setAuthorised(true)
window.dispatchEvent(new Event("profileUpdated"))
if(result.data.user.role ==="admin")
{
  sessionStorage.setItem("adminToken",result.data.token)
  console.log(JSON.parse(sessionStorage.getItem("admin")))
  sessionStorage.setItem("admin",JSON.stringify(result.data.user))
}
  setTimeout(()=>
  {
    if(result.data.user.role ==="admin")
    {
       navigate("/admin/home")
        } else {
          navigate('/')
        }
      }, 1500)
  
}
  }
  catch(err)
  {
   toast.error(err.response?.data?.message ||"Google login failed")
  }
}

return (
    <div className='bg-[url(/register.png)] min-h-screen w-full bg-cover bg-no-repeat flex justify-center items-center
    flex-col'>
      <h1 className='text-white text-3xl p-5 font-bold'>BOOKSTORE</h1>

      <div style={{height:'500px',width:'500px'}} className='bg-black border rounded flex items-center flex-col'>
        <div style={{height:'100px',width:'100px',borderRadius:'50%'}} className='border border-white flex items-center justify-center mt-5'>
          <FaUser className='text-white text-5xl'/>
        </div>
        <h2 className='text-white pt-5 text-xl font-bold tracking-wider'>{insideRegister?"REGISTER":"LOGIN"}</h2>
        {/* form */}
        <form className='w-full flex justify-center flex-col m-3' onSubmit={insideRegister?handleRegister:handleLogin}>
          {/* username */}
          
          {insideRegister &&
          <input value={userDetails.username} onChange={(e)=>setUserDetails({...userDetails,username:e.target.value})} type="text" placeholder='UserName' className='text-black bg-white placeholder-gray-500 p-2 mx-5 mb-9'   />}

          {/* email */}
          <input value={insideRegister?userDetails.email:loginDetails.email} onChange={(e)=>insideRegister?setUserDetails({...userDetails,email:e.target.value}):setLoginDetails({...loginDetails,email:e.target.value})} type="text" placeholder='Email ID' className='text-black bg-white placeholder-gray-500 p-2 mx-5'   />
          {/* password */}

           <div className='flex items-center'>
            <input value={insideRegister?userDetails.password:loginDetails.password} type={viewPassword?"text":"password"} onChange={(e)=>insideRegister?setUserDetails({...userDetails,password:e.target.value}):setLoginDetails({...loginDetails,password:e.target.value})} placeholder='Password' className='relative text-black bg-white placeholder-gray-500 w-full p-2 mx-5 mt-9'/>

{
  viewPassword?
   <FaEyeSlash onClick={()=>{setViewpassword(!viewPassword)}} style={{marginLeft:'440px'}} className='absolute text-gray-500 text-xl cursor-pointer mt-8 '/>
   :
    <FaEye onClick={()=>
    {
      setViewpassword(!viewPassword)
    }
    } style={{marginLeft:'440px'}} className='absolute text-gray-500 text-xl cursor-pointer mt-8 '/>
}

           
          
           </div>
          {/* forgot password */}
          {
            !insideRegister &&
            <div className="flex justify-between mt-5 mx-5 ">
              <p className='text-orange-300'>*Never share your password with others</p>

            <button className='text-white underline'>Forgot Password</button>
            </div>
          }
          {/* login btn */}
          {insideRegister ?
          <button type='submit' className='bg-green-700 p-2 mx-5 my-5 text-white'>REGISTER</button>
        :
        <button type='submit' className='bg-green-700 p-2 mx-5 my-5 text-white'>LOGIN</button> }
        {/* google Authentication */}
        {!insideRegister && (
          <div className='flex justify-center mx-5 mb-5 '>
            <GoogleLogin onSuccess={handleGoogleLogin}
            onError={()=>toast.error("Google login failed")}/>
          </div>
        )
        
          }
        {
          insideRegister ?
        <p className='text-blue-500 mx-5'>Already a user? <Link to={'/login'} className="underline ">Login</Link> </p> 
                 :
<p className='text-blue-500 mx-5'>Are you a new user? <Link to={'/register'} className="underline ">Register</Link></p>
        }
        </form>
      </div>
     <ToastContainer
position="top-right"
autoClose={5000}
theme="colored"
/>
    </div>
  )
}

export default Auth
