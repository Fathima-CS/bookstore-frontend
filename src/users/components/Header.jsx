import React, { useEffect, useState } from 'react'
import { CiInstagram } from "react-icons/ci";
import { FaXTwitter } from "react-icons/fa6";
import { CiFacebook } from "react-icons/ci";
import { Link, useNavigate } from 'react-router-dom';
import { FaUser } from "react-icons/fa";
import { FaBars } from "react-icons/fa";
import { IoLogOutOutline } from "react-icons/io5";
import { ImProfile } from "react-icons/im";
function Header() {

  const[listStatus,setListStatus] =useState(false)
  // login btn changer cheythitt profile dp varanm
  // conditional rendering base cheythitt
  const[token,setToken]=useState("")
  const [dp,setDp]=useState("")
  const[dropDown,setDropDown]=useState(false)
  const navigate=useNavigate();
useEffect(() => {
  const updateProfileImage = () => {
    const user = JSON.parse(sessionStorage.getItem("user") || "null")
    setDp(user?.picture || "")
  }

  updateProfileImage()

  window.addEventListener("profileUpdated", updateProfileImage)

  return () => {
    window.removeEventListener("profileUpdated", updateProfileImage)
  }
}, [])
  const menuBtnClick =()=>
  {
    setListStatus(!listStatus)
  }

  return (
    <>
    {/*....................... first part......................*/}
    {/*header upper part -logo with title and title,login*/}

     <div className="grid grid-cols-3 border px-5 py-2">
      {/* logo with title */}
      <div className="flex items-center "> 
      <img className='w-16 h-16' src="https://tse2.mm.bing.net/th/id/OIP.SFOEqy9iF1pZ4vDU0zCHLgHaHa?r=0&pid=ImgDet&w=197&h=197&c=7&dpr=1.3&o=7&rm=3" alt="logo"/>
         <h1 className='font-bold text-3xl ml-4 md:hidden'>BOOKSTORE</h1>
    </div>
    {/* title */}
    <div className='md:flex justify-center items-center hidden'> <h1 className='font-bold text-3xl'>BOOKSTORE</h1>
    </div>
    {/* login */}
    <div className='md:flex justify-end items-center text-black hidden '>
      {/* insta,twitter,facebook */}
      <CiInstagram className='mx-1 text-2xl'/>
      <FaXTwitter className='mx-1 text-2xl'/>
      <CiFacebook className='mx-1 text-2xl'/>
      {/* ee login button login cheythal kaanan padilla
      login cheythathinu shesham user profile photo aanu varende */}
    {dp
     ?
     <div className='relative inline-block px-5'>
      <button onClick={()=>setDropDown(!dropDown)}>
      <img src={dp} alt="User Profile" className='w-15 h-15 ' style={{borderRadius:"50%"}}/>
     </button>
{/* laptop screen */}
     {dropDown && 
      <div className='absolute right-0 bg-white text-black text-lg z-50 mt-2 w-40 rounded-md text-center shadow-lg'>
         <Link to={'/user/profile'} onClick={()=>setDropDown(false)} className='block flex items-center justify-center  gap-2'><ImProfile />Profile</Link>
        
        <button className="flex py-2 items-center justify-center gap-1" onClick={()=>
          {
            sessionStorage.clear();
            setDp("")
            setToken("")
            setDropDown(false)
            navigate('/login')
           
          }
        }>< IoLogOutOutline className='ml-10'/>Logout</button>
      </div>
     }
     </div>
  
    
    : 
     <Link to={'/login'} className=' flex items-center text-black text-lg px-3 mx-2 py-2 rounded border 
      hover:bg-black hover:text-white'><FaUser  className='mx-2 text-inherit'/>  <span>LOGIN</span>
</Link>}
    </div>
    </div>

    {/* ...................second part ....................... */}
    {/* lower part-links & menu +login btn */}

    <div className='w-full md:flex bg-black justify-center items-center'>
   
    {/* mobile */}

    <div className=' flex  justify-between items-center text-white text-2xl md:hidden py-2 px-3'>
<button onClick={menuBtnClick}><FaBars /></button>
  {dp
     ?
     <div className='relative inline-block'>
      <button onClick={()=>setDropDown(!dropDown)}>
      <img src={dp} alt="User Profile" className='w-15 h-15' style={{borderRadius:"50%"}}/>
     </button>

     {dropDown && 
      <div className='absolute right-0 bg-white text-black text-sm  z-50 mt-2 w-30 rounded-md text-center shadow-lg'>
        <Link to={'/user/profile'} onClick={()=>setDropDown(false)} className='block flex items-center justify-center  gap-2'><ImProfile />Profile</Link>
        
        <button className="flex py-2 items-center justify-center text-center gap-1" onClick={()=>
          {
            sessionStorage.clear();
            setDp("")
            setToken("")
            setDropDown(false)
            navigate('/login')
           
          }
        }><IoLogOutOutline className='ml-7'/>Logout</button>
      </div>
     }
     </div>
  
    
    : 
   <Link
  to={'/login'}
  className='flex items-center text-white text-lg px-3 mx-2 py-2 rounded border border-white hover:bg-white hover:text-black'
>
  <FaUser className='mx-2 text-inherit' />
  <span>LOGIN</span>
</Link>}
    </div>  
    <div className={listStatus?'flex flex-col py-3 gap-3':'md:flex p-3 gap-5 hidden'}>

      
        {/* div- menu bar & login btn */}
      <Link to={'/'} className='text-white'>HOME</Link>
      <Link to={'/books'} className='text-white'>BOOKS</Link>
      {/* <Link to={'/'} className='text-white'>CAREERS</Link> */}
      <Link to={'/contact'} className='text-white'>CONTACT</Link>
    </div>

    
    </div> 
    </>
  )
}

export default Header
