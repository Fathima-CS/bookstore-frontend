import React , {useState} from 'react';
import Header from '../components/Header';
import Footer from '../../components/Footer';
import { FaCheckCircle } from "react-icons/fa";
import SellBooks from '../../users/components/SellBooks';
import BookStatus from '../../users/components/BookStatus';
import Purchase from '../../users/components/Purchase';
import Edit from '../../users/components/Edit';
import { toast } from 'react-toastify';
import { updateUserDetailsAPI } from '../../services/allAPI';



function Profile() {
  const[tab,setTab]=useState(1)
// images store cheyyan
const [profileImage,setProfileImages]=useState(null)
  const[user,SetUser]=useState(()=>
  {
    return JSON.parse(sessionStorage.getItem("user") || "null")
  })
  // user add cheytha book user thanne detlete cheyyanam
const handleImageChange =(e)=>
{
   setProfileImages(e.target.files[0])
}
const handleImageUpload = async () => {

  const token = sessionStorage.getItem("token")
if(!token)
{
  return toast.warning("Please login again")
}
  const reqHeader = {
    Authorization: `Bearer ${token}`
  }

  if (!profileImage) {
    return toast.warning("Please select an image")
  }

  const reqBody = new FormData()
  reqBody.append("picture", profileImage)

  try {
    const result = await updateUserDetailsAPI(
      user._id,
      reqBody,
      reqHeader
    )

    if (result.status === 200) {

      SetUser(result.data.user)

      sessionStorage.setItem(
        "user",
        JSON.stringify(result.data.user)
      )
      window.dispatchEvent(new Event("profileUpdated"))

      setProfileImages(null)

      toast.success("Profile picture updated successfully")
    }

  } catch (err) {
    console.log(err)
    toast.error(
      err.response?.data?.message || "Profile upload failed"
    )
  }
}


  return (
    <>
    <Header/>
    {/* BLACK DIV */}
  <div style={{height:'200px'}} className="bg-black"></div>

    {/* PROFILE IMAGE */}
 <div style={{height:'230px',width:'230px',borderRadius:'50%',marginLeft:'70px',marginTop:'-130px'}} className="bg-white p-3 ">

<label htmlFor="profileImage" className='cursor-pointer'>
  <img src={profileImage? URL.createObjectURL(profileImage):user?.picture} 
style={{height:'200px',width:'200px',borderRadius:'50%',marginLeft:'10px'}} alt="profile photo"/>
</label>

<input type='file' id='profileImage' accept='image/*' hidden onChange={handleImageChange} />

 </div>
 {profileImage && (
  <button onClick={handleImageUpload} className='bg-blue-600 text-white px-5 py-2 rounded'>Upload Profile Photo</button>
 )}
{/* name with edit block */}
<div className="md:flex justify-between items-center my-8 px-10">
  <h1 className="text-2xl font-semibold flex items-center gap-2 my-5">
    {user?.username}<FaCheckCircle className='text-blue-600' />
  </h1>
  
  <Edit onProfileUpdate={SetUser}/>
</div>
{/* paragraph content */}
<p className="text-justify text-xl md:px-20 px-5 my-5">
  {user?.bio}
</p>
{/* tab with contents */}
<div className="md:px-40">
  {/* tab */}
<div className="flex items-center justify-center font-semibold p-5 gap-10 text-xl my-8">
<p onClick={()=>setTab(1)} className={tab==1?'text-blue-500 border-t border-r border-gray-200 border-l p-2  cursor-pointer':'border-gray-200 border-b p-4 cursor-pointer'}>Sell Books</p>

<p onClick={()=>setTab(2)} className={tab==2?'text-blue-500 border-t border-r border-gray-200 border-l p-2  cursor-pointer':'border-gray-200 border-b p-4 cursor-pointer'}>Book Status</p>

<p onClick={()=>setTab(3)} className={tab==3?'text-blue-500 border-t border-r border-gray-200 border-l p-4  cursor-pointer':'border-gray-200 border-b p-4 cursor-pointer'}>Purchase History</p>
</div>
{/* contents */}
{tab===1 && <SellBooks/>}
{tab===2 && <BookStatus/>}
{tab===3 && <Purchase/>}

</div>

    <Footer/>
    
    </>
  )
}

export default Profile
