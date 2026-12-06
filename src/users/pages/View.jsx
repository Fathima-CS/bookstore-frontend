import React, { useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { FaCamera, FaEye } from 'react-icons/fa'
import {useState} from 'react'
import { FaBackward } from "react-icons/fa";
import { FaX } from 'react-icons/fa6'
import { getsingleViewBook , makePaymentAPI } from '../../services/allAPI'
import { toast } from 'react-toastify'
import { Link, useParams } from 'react-router-dom'
function View() {
  const[modalStatus,setModalStatus] =useState(false)
  // oru single bbokk aayath konda && operator use cheyunnath
  const[singleBook,setSingleBook]=useState(null)
 const {id}=useParams()

useEffect(()=>
{
  viewSingleBook()
},[id])

  const viewSingleBook=async()=>
  {
    try{
    const result=await getsingleViewBook(id)
    
    if(result.status ===200)
    {
      setSingleBook(result.data.book)
    }
    }
    catch(err)
    {
      console.log(err)
      toast.error(err.response?.data?.message || "something went wrong")
    }
  }
  // makepayment
  const makePayment=async()=>
  {  
try
{
  const token=sessionStorage.getItem("token")
  if(!token)
  {
   return toast.info("Please login again")
  }
  const reqHeaders=
  {
    Authorization:`Bearer ${token}`
  }
 const result=await makePaymentAPI(id,reqHeaders)
 if(result.status ===200)
 {
 const { checkoutURL } = result.data
  window.location.href = checkoutURL
 }
}
catch(err)
{
  console.log(err)
  toast.error(err.response?.data?.message || "Something went wrong")
}
  }
  return (
    <>
    <Header/>
    {/* main view page-content book */}
    {singleBook &&
       <div className="max-h-screen shadow border rounded m-9">
      <div className=' grid grid-cols-4 p-6 '>
{/* col- */}
<div className="col-span-1">
        <img src={singleBook.imageURL} alt={singleBook.bookTitle} className='w-80 h-64 object-contain' />
      </div>
<div className="col-span-3 px-7">
  {/* first row */}
  <div className='flex justify-between'>
<h1 className='text-lg font-semibold'>{singleBook.bookTitle}</h1>
<button onClick={()=>setModalStatus(!modalStatus)} className='text-xl'><FaEye/></button>

  </div>
  {/* second row */}
  <div>
    <h1 className='text-blue-500 text-lg py-1 '>-{singleBook.author}</h1>
  </div>
  {/* third row */}
  <div className='md:grid grid-cols-3'>
    {/* first column */}
    <div className="flex flex-col text-lg font-semibold">
  <h1 className='py-2'>Publisher : {singleBook.publisher}</h1>
  <h1 className='py-2'>Seller Mail : {singleBook.sellerMail}</h1>
  <h1 className='py-2'>Category : {singleBook.category}</h1>

    </div>
    {/* second column */}
    <div className="flex flex-col text-lg font-semibold">
  <h1 className='py-2'>Language : {singleBook.language}</h1>
  <h1 className='py-2'>Real Price : ${singleBook.ogPrice} </h1>
    </div>
    {/* third column */}
     <div className="flex flex-col text-lg font-semibold">
  <h1 className='py-2'>No.of Pages : {singleBook.noOfPages}</h1>
  <h1 className='py-2'>ISBN : {singleBook.isbn}</h1>
    </div>
  </div>
  {/* fourth row */}
  <div>
    <h1 className='text-lg font-semibold py-7 tracking-wider text-justify'>{singleBook.abstract}
</h1>
  </div>
  {/* fifth row */}
  <div className='flex justify-end p-5 gap-8 text-white'>
    <Link to="/books" className='bg-blue-900 px-5 py-3 rounded text-lg flex jus+tify-center items-center gap-3'> <FaBackward />Back</Link>
{/* payment button */}
    {singleBook.status === 'available' ?
    ( <button onClick={makePayment} className='bg-green-900 px-5 py-3 rounded text-lg'>Buy ₹ {singleBook.discountPrice} </button>):(
      <button disabled className='bg-yellow-500 px-3 py-3 rounded text-lg'>Sold out</button>
    )}
 
  </div>
</div>
      </div>
      
  
    </div>
    }
    {/* modal */}
    {modalStatus &&
    <div className="relative z-10 ">
      <div className="bg-gray-500/75 fixed inset-0 overflow-y-auto">
      <div className="flex justify-center items-center
       ">
        <div className="bg-white md:w-260 w-100 ">
          {/* modal title */}
          <div className="bg-black text-white flex justify-between items-center p-7">
            <h2>Books Image</h2>
            <button onClick={()=>setModalStatus(!modalStatus)}><FaX/></button>
          </div>
          {/* modal body */}
          <div>
         <p className='gap-3 flex items-center text-blue-800 p-8'><FaCamera/>Camera clicks of the book in the hand of seller</p>
         {/* book images in row */}
         <div className="md:flex flex-wrap px-5 py-5 gap-5 justify-center items-center">
          {singleBook.uploadImages?.map((image,index)=>
          (
            <img   key={index}
      className="md:w-80 w-80 py-5"
      src={image}
      alt={`${singleBook.bookTitle}`}/>
          ))}
         </div>

          </div>


        </div>
      </div>


    </div>
    </div>
    
    }
    
   <Footer/>
    
    </>
   
  )
}

export default View
