import React, { useContext } from 'react'
import { FaPowerOff } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { routeGuardContext } from '../../contextAPI/GuardContext'

function AdminHeader() {
   const {setRole,setAuthorised}=useContext(routeGuardContext)
   const handleLogout=(()=>
   {
    sessionStorage.clear()
    localStorage.clear()
      setRole('')
      setAuthorised(false)
   
   })
  return (
   <>
   {/* header upper part */}
<div className="flex justify-between items-center px-8">
   {/* logo with title */}
<div className="flex items-center "> 
      <img className='w-16 h-16' src="https://tse2.mm.bing.net/th/id/OIP.SFOEqy9iF1pZ4vDU0zCHLgHaHa?r=0&pid=ImgDet&w=197&h=197&c=7&dpr=1.3&o=7&rm=3" alt="logo"/>
         <h1 className='font-bold text-3xl ml-4'>BOOKSTORE</h1>
    </div>
 {/* logout */}
 <Link to={'/login'} onClick={handleLogout} className='border rounded p-2 bg-black text-white hover:bg-white hover:text-black flex justify-center items-center gap-2 py-3'><FaPowerOff/>LOGOUT</Link>
</div>
   {/* header lower part */}
   <div className="bg-black p-2">
<marquee><p className='text-white text-lg'>Welcome , Admin! You're all set to manage and monitor the system . Let's get into work!</p></marquee>
   </div>
   </>
  )
}

export default AdminHeader
