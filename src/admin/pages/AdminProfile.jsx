import React, { useEffect,useState,useRef } from 'react'
import AdminHeader from '../../admin/components/AdminHeader'
import AdminSideBar from '../../admin/components/AdminSideBar'
import Footer from '../../components/Footer'
import { FaPen } from 'react-icons/fa6'
import { toast } from 'react-toastify'
import { viewAdminProfileAPI,updateAdminProfileAPI } from '../../services/allAPI'
function AdminProfile() {
  const[adminProfileDetails,setAdminProfileDetails]=useState({})
  const fileInputRef = useRef(null)
  const[profileImage,setprofileImage]=useState(null)
  const [password, setPassword] = useState("")
const [confirmPassword, setConfirmPassword] = useState("")

  useEffect(()=>
  {
    viewProfiledetails()
  },[])
  const viewProfiledetails=async()=>
  {
const token=sessionStorage.getItem("adminToken")
      if(!token)
      {
        return toast.warning("token is missing")
      }
      const reqHeaders=
      {
        Authorization:`Bearer ${token}`
      }
    try{
      const result=await viewAdminProfileAPI(reqHeaders)
      console.log("Admin Profile Response:", result)
      if(result.status === 200)
      {
        setAdminProfileDetails(result.data.admin)
      }
    }
    catch(err)
    {
      console.log(err)
      return toast.warning(err.response?.data?.message || "something went wrong Admin Profile Details")
    }
  }
 const handleSubmit = async (e) => {
    e.preventDefault()

    const token = sessionStorage.getItem("adminToken")

    if (!token) {
        return toast.warning("Token is missing")
    }

    if (!adminProfileDetails.username?.trim()) {
        return toast.warning("Please enter username")
    }

    if (password !== confirmPassword) {
        return toast.warning("Passwords do not match")
    }

    const reqHeaders = {
        Authorization: `Bearer ${token}`
    }

    const reqBody = new FormData()

    reqBody.append("username", adminProfileDetails.username)

    if (password) {
        reqBody.append("password", password)
    }

    if (profileImage) {
        reqBody.append("picture", profileImage)
    }

    try {
        const result = await updateAdminProfileAPI(
            adminProfileDetails._id,
            reqBody,
            reqHeaders
        )

     if (result.status === 200) {
    setAdminProfileDetails(result.data.user)

    // Update sessionStorage
    const admin = JSON.parse(
        sessionStorage.getItem("admin") || "{}"
    )

    sessionStorage.setItem(
        "admin",
        JSON.stringify({
            ...admin,
            ...result.data.user
        })
    )

    // Notify Sidebar
    window.dispatchEvent(new Event("adminProfileUpdated"))

    setprofileImage(null)
    setPassword("")
    setConfirmPassword("")

    if (fileInputRef.current) {
        fileInputRef.current.value = ""
    }

    toast.success("Admin profile updated successfully")
}
    } catch (err) {
        console.log(err)
        toast.warning(
            err.response?.data?.message || "Profile update failed"
        )
    }
}
  return (
     <>
    
    <AdminHeader/>
    <div className="md:grid grid-cols-5">
      <div className="col-span-1">
        <AdminSideBar/>
      </div>
      <div className="col-span-4 p-10">
        <h1 className='font-bold text-center my-5 tracking-wider text-3xl'>Settings</h1>
<div className="md:grid grid-cols-2 gap-10">
  {/* first content part */}
  <div>
    <p className='text-2xl text-wrap text-justify my-7 font-bold'>Welcome to Admin Settings Panel</p>
    <p className='text-lg text-wrap text-justify my-3'>
    Welcome to the Admin Settings Panel! This section provides a centralized
    place to manage and customize your account preferences, security options,
    and administrative activities. As an administrator, you can update your
    profile information, manage login credentials, monitor account activity,
    and maintain the overall security of your account. You can also review
    important account details, modify personal information, and configure
    available settings according to your requirements. Regularly reviewing
    these settings helps ensure that your account information remains accurate,
    your login credentials stay secure, and your administrative activities
    are properly monitored. This panel is designed to provide a convenient
    and organized experience, allowing you to manage your account efficiently
    while maintaining privacy, security, and reliable access to the system.
  </p>

    <p className='text-xl text-wrap text-justify my-3 font-semibold'>👤 Account Settings</p>
<p className='text-lg text-wrap text-justify my-3'>Profile Information:Update your administrator name,
    email address, phone number, and profile picture to keep your account
    information current.

Login Credentials:Change your password regularly and
    enable Two-Factor Authentication (2FA), if supported, to improve account
    security and protect against unauthorized access.</p>

    </div>
    {/* form part */}
    <form onSubmit={handleSubmit} className="flex justify-center items-center flex-col my-5 bg-blue-100 pt-8">
               <label htmlFor="uploadImg" className='flex justify-center items-center'>
                <input  ref={fileInputRef} onChange={(e)=>{setprofileImage(e.target.files[0])}} type="file" id='uploadImg' accept='image/*' hidden/>
                <img src={profileImage?URL.createObjectURL(profileImage):adminProfileDetails.picture} alt="profile" style={{borderRadius:'50%',width:'190px',height:'160px'}} />

               </label>
               <button
    type="button"
    onClick={() => fileInputRef.current?.click()}
    className="bg-yellow-500 p-2 text-white"
>
    <FaPen />
</button>
{/* name */}
<div className='flex justify-start flex-col my-10'>
 <input
  type="text"
  value={adminProfileDetails.username || ""}
  onChange={(e) =>
    setAdminProfileDetails({
      ...adminProfileDetails,
      username: e.target.value
    })
  }
  placeholder="Username"
  className="bg-white p-2 rounded mx-6"
/>
{/* password */}
 <input type="password"  value={password}
  onChange={(e) => setPassword(e.target.value)} placeholder='Password' className='bg-white p-2 rounded mx-6 my-4' />
{/* confirm password */}
 <input type="password"  value={confirmPassword}
  onChange={(e) => setConfirmPassword(e.target.value)} placeholder='Confirm Password' className='bg-white p-2 rounded mx-6' />

{/* button */}
<div className="flex justify-center items-center mt-10">
  <button type="button"
    onClick={() => {
        setPassword("")
        setConfirmPassword("")
        setprofileImage(null)

        if (fileInputRef.current) {
            fileInputRef.current.value = ""
        }
    }}className='border rounded p-2 mx-4 bg-red-600 text-white hover:bg-white hover:text-red-700'>RESET</button>
  <button type='submit' className='border rounded p-2 mx-4 bg-green-900 text-white hover:bg-white hover:text-green-800'>SUBMIT</button>
</div>

</div>



{/* button */}

            </form>
</div>
      </div>
    </div>
    <Footer/>
    </>
  )
}

export default AdminProfile
