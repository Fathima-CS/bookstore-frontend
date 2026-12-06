import React, { useEffect, useState } from 'react'
import { FaEdit } from "react-icons/fa";
import { FaPen, FaX } from 'react-icons/fa6';
import { toast } from 'react-toastify';
import { updateUserDetailsAPI } from '../../services/allAPI';


function Edit({onProfileUpdate}) {
  const[offcanvasStatus,setOffcanvasStatus]=useState(false)
  const[userDetails,setUserDetails]=useState({
    id:"",
    username:"",
    password:"",
    bio:""
  })
  const[confirmPassword,setConfirmPassword]=useState("")
  const[profileImage,setProfileImage]=useState("")
useEffect(()=>
{
  const user=JSON.parse(sessionStorage.getItem("user"))
  if(user)
  {
    setUserDetails(
      {
        id:user._id,
        username:user.username || "",
        password:"",
        bio:user.bio || ""
      }
    )
    setProfileImage(user.picture || "")

  }
},[])
// resetbutton-pazahaya value return varanm
const handleReset=()=>
{
  const user=JSON.parse(sessionStorage.getItem("user"));
  if(user)
  {
    setUserDetails({
      id:user._id,
      username:user.username || "",
      password:"",
      bio:user.bio || ""
      
    })
    setConfirmPassword("")
  }
}
const handleSubmit =async()=>
{
  const {id,username,bio,password}=userDetails
  // validation
  if(!username.trim() || !bio.trim())
  {
    toast.info("Please fill all required fields")
    return
  }

  // validation password
  if(password && password !==confirmPassword)
  {
    toast.info("Password does not match")
    return
  }
  const token=sessionStorage.getItem("token")
  if(!token)
  {
    toast.error("Please login again")
    return
  }
  // request header
  const reqHeader=
  {
    Authorization :`Bearer ${token}`
  }
  // req Body
   const reqBody=
  {
    username,
    password,
    bio
  }
  try
  {
   const result=await updateUserDetailsAPI(id,reqBody,reqHeader)
   if(result.status ===200)
   {
    toast.success("Profile updated successfully")
    // store updated value to sessionstorage
    sessionStorage.setItem("user",JSON.stringify(result.data.user))
onProfileUpdate(result.data.user)
    setOffcanvasStatus(false)
   }
  }
  catch(err)
  {
    toast.error(err.response?.data?.message || "Something went wrong")
  }
}

  return (
    <div>
      <button onClick={()=>setOffcanvasStatus(true)} className="text-blue-900 py-3 px-5 rounded border flex items-center gap-2"><FaEdit />Edit</button>
    {/* offcanvas */}
   {
     offcanvasStatus && 
     <div>
         <div className='fixed inset-0 bg-gray-500/75 w-full h-full'></div>
         <div className="bg-white h-full w-90 fixed top-0 left-0">
            {/* header */}
            <div className="bg-black text-white p-5 flex justify-between items-center">
              <h1 className='text-xl'>Update Profile</h1>
              <button><FaX onClick={()=>setOffcanvasStatus(false)}/></button>
            </div>
            {/* body */}
            <div className="flex justify-center items-center flex-col my-5">
               <label htmlFor="uploadImg" className='flex justify-center items-center'>
                <input type="file" id='uploadImg' hidden/>
                <img src={ profileImage|| "https://img.freepik.com/premium-photo/passport-photo-man-welldressed-caucasian-businessman-suit-tie-smiling-id-portrait_817921-61256.jpg?w=2000"} alt="profile" style={{borderRadius:'50%',width:'190px',height:'160px'}} />

               </label>
               <button style={{marginTop:'-20px'}} className='bg-yellow-500 p-2 text-white'><FaPen/></button>
{/* name */}
<div className='flex justify-start flex-col my-10'>
  <input type="text" value={userDetails.username} onChange={(e)=>setUserDetails({...userDetails,username:e.target.value})} placeholder='Username' className='border border-gray-200 p-2 rounded mx-6' />
{/* password */}
 <input type="password" value={userDetails.password} onChange={(e)=>setUserDetails({...userDetails,password:e.target.value})} placeholder='Password' className='border border-gray-200 p-2 rounded mx-6 my-4' />
{/* confirm password */}
 <input type="password" value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)}placeholder='Confirm Password' className='border border-gray-200 p-2 rounded mx-6' />
{/* bio */}

<textarea rows={4} value={userDetails.bio} onChange={(e)=>setUserDetails({...userDetails,bio:e.target.value})} placeholder='Bio' className='border border-gray-200 p-2 rounded mx-6 my-4 resize-none' ></textarea>

{/* button */}
<div className="flex justify-end items-center mt-10">
  <button onClick={handleReset} className='border rounded p-2 mx-4 bg-red-700 text-white hover:bg-white hover:text-red-700'>RESET</button>


  <button onClick={handleSubmit} className='border rounded p-2 mx-4 bg-green-900 text-white hover:bg-white hover:text-green-800'>SUBMIT</button>
</div>

</div>



{/* button */}

            </div>
         </div>
    </div>
   }

    </div>
   
  )
}

export default Edit
