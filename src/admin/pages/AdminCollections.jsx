import React, { useEffect, useState } from 'react'
import AdminHeader from '../../admin/components/AdminHeader'
import AdminSideBar from '../../admin/components/AdminSideBar'
import Footer from '../../components/Footer'
import { toast } from 'react-toastify'

import { adminGetBookDetailsAPI, adminGetUserDetailsAPI,adminApproveBookAPI,adminGetFeedbackDetailsAPI } from '../../services/allAPI'

function AdminCollections() {
  const[tab,setTab]=useState(1)
  const[allBook,setAllBook]=useState([])
  const[allUser,setAllUser]=useState([])
  const[allContents,setAllContents]=useState([])

  useEffect(()=>
  {
    getAllBookDetails()
    getAllUserDetails()
    getAllFeedbackDetails()

  },[])
  // book view cheyuunath
  const getAllBookDetails= async()=>
  {
    const token=sessionStorage.getItem("adminToken")
    if(!token)
    {
      return toast.warning("Token missing")
    }
    const reqHeaders=
    {
      Authorization: `Bearer ${token}`
    }
    try
    {
     const result=await adminGetBookDetailsAPI(reqHeaders)
     console.log(result.data.book)

     if(result.status===200)
      {
       setAllBook(result.data.book);
       console.log(allBook)
      } 
    }
    catch(err)
    {
      console.log(err)
      toast.error(err.response?.data?.message || "something went wrong admin get book details!!")
    }
  }
  const getAllUserDetails= async()=>
  {
    const token=sessionStorage.getItem("adminToken")
    if(!token)
    {
      return toast.warning("Token missing")
    }
    const reqHeaders=
    {
      Authorization: `Bearer ${token}`
    }
    try
    {
     const result=await adminGetUserDetailsAPI(reqHeaders)
     console.log(result.data.users)

     if(result.status===200)
      {
       setAllUser(result.data.users);
       console.log(allUser)
      } 
    }
    catch(err)
    {
      console.log(err)
      toast.error(err.response?.data?.message || "something went wrong admin get User details!!")
    }
  }
  const handleApproveBook=async(id)=>
    
  {
    const token=sessionStorage.getItem("adminToken")
    if(!token)
    {
      return toast.warning("Token missing")
    }
    const reqHeaders=
    {
      Authorization:`Bearer ${token}`
    }
    try{

      const result=await adminApproveBookAPI(id,reqHeaders)
      if(result.status === 200)
      {
        toast.success("Book approved successfully")
        setAllBook(prevBooks=>
          prevBooks.map(book=>
            book._id === id  ? { ...book, status: 'available' }
            : book
          )
        )
      }
    }
    catch(err)
    {
      console.log(err)
      toast.error(err.response?.data?.message || "Book Approval failed")
    }
  }
  const getAllFeedbackDetails=async()=>
  {
    const token=sessionStorage.getItem("adminToken")
    if(!token)
    {
      return toast.warning("Token missing")
    }
      const reqHeaders=
      {
        Authorization:`Bearer ${token}`
      }
    try{
  const result=await adminGetFeedbackDetailsAPI(reqHeaders)
  if(result.status === 200)
  {
    setAllContents(result.data.contacts)
  }
  
    }
    catch(err)
    {
      console.log(err)
      toast.error(err.response?.data?.message || "Feedback display internal server error")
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
        <h1 className='text-center font-bold text-4xl'>All Collections</h1>
         {/* tab */}
       <div className='flex text-center justify-center font-bold text-xl my-5 gap-10 p-2'>
       
        <p onClick={()=>setTab(1)} className={tab==1?"font-bold text-blue-500 border-l border-r border-t px-2 py-1 border-gray-200 rounded cursor-pointer":"border-b border-gray-200 cursor-pointer "}>Books</p>
        <p onClick={()=>setTab(2)} className={tab==2?"font-bold text-blue-500 border-l border-r border-t px-2 py-1 border-gray-200 rounded cursor-pointer":"border-b border-gray-200 cursor-pointer "}>Users</p>
        <p onClick={()=>setTab(3)} className={tab==2?"font-bold text-blue-500 border-l border-r border-t px-2 py-1 border-gray-200 rounded cursor-pointer":"border-b border-gray-200 cursor-pointer "}> Contact Messages</p>
       </div>
       {/* tab content */}
       {
        tab===1 && <div>
      <div className="md:grid grid-cols-4 w-full my-5">
      
      {/* duplicate book card */}
      {allBook.map((book) => (
  <div key={book._id} className="rounded shadow p-5 mx-4 mb-5 flex flex-col">

    {/* Book Image */}
    <div className="w-full h-[280px] flex justify-center items-center">
      <img
        src={book.imageURL}
        alt={book.bookTitle}
        className="w-[190px] h-[260px] object-contain"
      />
    </div>

    {/* Book Content */}
    <div className="flex flex-col flex-grow p-5">

      <h3 className="text-blue-400 text-xl font-bold tracking-widest min-h-[60px]">
        {book.author}
      </h3>

      <h4 className="text-lg mt-2 min-h-[55px]">
        {book.bookTitle}
      </h4>

      <h4 className="mt-2 text-lg">
        ₹{book.ogPrice}
      </h4>

   {book.status === 'pending'
   ?
     <button onClick={()=>handleApproveBook(book._id)} className="bg-green-500 p-2 mt-4 rounded text-white w-full">
        APPROVE
      </button>
      :
       <button disabled className="bg-green-500 p-2 mt-4 rounded text-white w-full">
        {book.status.toUpperCase()}
      </button>}

    </div>
  </div>
))}

        
      </div>

        </div>
       }
       {
        tab===2 && <div className="md:grid grid-cols-3 w-full my-5">
      {/* duplicate book card */}
    {allUser.map((user)=>
    (
       <div key={user._id} className="bg-gray-200 rounded p-5 m-3 text-wrap">
      <p className='text-red-600 font-bold'>ID :{user._id}</p>
      <div className='flex items-center mt-2 text-wrap' >
        {/* user Image */}
        <img height={'120px'} width={'100px'} style={{borderRadius:'50%'}} src={user.picture} alt="" />
        {/* contents */}
        <div>
          <h4 className='text-blue-800 text-2xl font-bold'>{user.username}</h4>
          <p>{user.email}</p>
        </div>
      </div>
     </div>
    ))}

        
      </div>
       }
       {
    tab === 3 &&
    <div className="md:grid grid-cols-2 gap-5 w-full my-5">

        {allContents.length === 0 ?
            <p className="text-center text-gray-500 col-span-2">
                No contact messages found
            </p>
            :
            allContents.map((content) => (
                <div
                    key={content._id}
                    className="bg-gray-200 rounded shadow p-5 m-3"
                >
                    <h3 className="text-blue-800 text-xl font-bold">
                        {content.username}
                    </h3>

                    <p className="text-gray-600 mt-2">
                        Email: {content.email}
                    </p>

                    <h4 className="font-bold mt-3">
                        Message:
                    </h4>

                    <p className="text-gray-700 mt-1">
                        {content.message}
                    </p>
                </div>
            ))
        }

    </div>
}
      </div>
    </div>
    <Footer/>
    </>
  )
}

export default AdminCollections
