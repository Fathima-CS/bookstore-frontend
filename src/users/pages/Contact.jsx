import React ,{useState} from 'react'
import Header from '../components/Header'
import { FaLocationDot } from "react-icons/fa6";
import { IoMdContact } from "react-icons/io";
import { MdEmail } from "react-icons/md";
import Footer from '../../components/Footer'
import { IoIosSend } from "react-icons/io";
import { toast } from 'react-toastify';
import { contactDetailsAPI } from '../../services/allAPI';
function Contact() {

   const[contactDetails,setContactDetails]=useState({
    username:"",
    email:"",
    message:""
   })
const handleClick=(e)=>
{

  setContactDetails({...contactDetails,[e.target.name]:e.target.value})
}
const handleSubmit=async(e)=>
{
  e.preventDefault()
  const {username,email,message}=contactDetails

  if (!username.trim() || !email.trim() || !message.trim()) {
    return toast.info("Please fill the form completely !!!")
}

 const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

if (!emailPattern.test(email)) {
    return toast.info("Please enter a valid email")
}

  const reqBody={username,email,message}
  try
  {
    const result=await contactDetailsAPI(reqBody)
    if(result.status === 200)
    {
      toast.success("Contacts Details added successfully")
    }
    setContactDetails({
    username: "",
    email: "",
    message: ""
})

  }
  catch(err)
  {
    toast.error(err.response?.data?.message || "something went wrong")
  }
}
  return (
    
    <div>
      <Header/>
      <div className="flex justify-center items-center flex-col">
        <h1 className='text-black text-3xl font-bold py-8 '>Contacts</h1>
        <p className='text-xl text-justify px-50'>We value every reader and are always happy to assist you. If you have any questions about our books, orders, or services, please don't hesitate to contact us. Our friendly support team is ready to provide quick and helpful assistance. Whether you're looking for a specific title or need personalized book recommendations, we're here for you. We strive to make your shopping experience smooth and enjoyable. You can reach us by phone, email, or through our contact form. We aim to respond to all inquiries as quickly as possible. Your feedback and suggestions help us improve our services every day. Thank you for choosing our bookstore and being a part of our reading community. We look forward to hearing from you and helping you discover your next favorite book.</p>
        
        <div className='md:flex flex-row py-8 gap-15 text-lg'>
          {/* content 1 */}
          <div  className='flex gap-2 items-center '><div className='bg-gray-500 text-2xl p-2' style={{borderRadius:"50%"}}><FaLocationDot /></div>123 Main Street,Apt 48,Anytown ,CA 91234</div>
          {/* content 2 */}
           <div  className='flex gap-2 items-center '><div className='bg-gray-500 text-2xl p-2' style={{borderRadius:"50%"}}><IoMdContact /></div>+91 9756789876</div>
          {/* content 3 */}
 <div  className='flex gap-2 items-center '><div className='bg-gray-500 text-2xl p-2' style={{borderRadius:"50%"}}><MdEmail /></div>bookstore123@gmail.com</div>
</div>
<div className='md:flex items-center justify-center gap-10 py-10'>
  
 <form onSubmit={handleSubmit} style={{height:"450px"}} className='bg-gray-400 flex flex-col'>
    <input onChange={handleClick} name='username' value={contactDetails.username} type='text' placeholder='Name' className='text-black bg-white border p-2 mx-5 my-7 w-100'/>

    <input onChange={handleClick} name='email' value={contactDetails.email} type='email' placeholder='Email ID' className='text-black bg-white border p-2  mx-5 my-3 w-100'/>

    <textarea onChange={handleClick} name='message' value={contactDetails.message}  placeholder='Message' className='text-black bg-white border p-2  mx-5 my-3 w-100 h-40'></textarea>

  <button type='submit' className='text-white text-xl bg-black border p-2 flex  items-center justify-center mx-5 my-3 w-100 gap-2'>Send <IoIosSend /></button>
  </form>
  
  <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241318.22867291083!2d72.713539731927!3d19.081434215005185!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1786029840228!5m2!1sen!2sin" width="400"  height="450" style={{border:'0'}} allowFullScreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>

      </div>
      <Footer/>
    </div>
  )
}

export default Contact
