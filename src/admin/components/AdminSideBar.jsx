import React, { useState,useEffect } from 'react'
import { FaBookReader, FaHome } from 'react-icons/fa'
import { FaGears } from 'react-icons/fa6'
import { Link } from 'react-router-dom'
function AdminSideBar() {
  // dynamic value display cheyyan(name)
    const [admin,setAdmin]=useState(()=>
    {
      return JSON.parse(sessionStorage.getItem("admin") || "null")
    })
    useEffect(() => {
    const updateAdmin = () => {
        setAdmin(
            JSON.parse(sessionStorage.getItem("admin") || "null")
        )
    }

    window.addEventListener("adminProfileUpdated", updateAdmin)

    return () => {
        window.removeEventListener("adminProfileUpdated", updateAdmin)
    }
}, [])
  return (
    <>
    <div className="bg-blue-100 md:min-h-screen h-fit md:flex flex-col text-center">
  {/* admin image */}
  <div className='flex justify-center items-center my-5'>
    <img src={admin?.picture || "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"} alt="profile image" width={'160px'} style={{borderRadius:'50%'}}/>
  </div>
  {/* name */}
  <h1 className='font-bold text-2xl'>{admin?.username}</h1>
{/* links */}
<div className="flex flex-col  justify-center items-center">
  
  <Link to={'/admin/home'} className='mt-6 mb-2 text-lg font-semibold flex items-center gap-3'><FaHome/>Dashboard</Link>


  <Link to={'/admin/collections'} className='mt-6 mb-2 text-lg font-semibold flex items-center gap-3'><FaBookReader/>Resources</Link>


  <Link to={'/admin/profile'} className='mt-6 mb-2 text-xl font-semibold flex items-center gap-3'><FaGears/>Settings</Link>
</div>

    </div>
    
    
    </>
  )
}

export default AdminSideBar
