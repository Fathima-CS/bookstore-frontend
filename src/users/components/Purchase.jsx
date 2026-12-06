import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { purchasedUserAPI } from '../../services/allAPI'

function Purchase() {

  const[purchaseBooks,setPurchaseBooks]=useState([])

useEffect(()=>
{
  purchasedBookByUser()
},[])

  const purchasedBookByUser=async()=>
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
    try
    {
        const book=await purchasedUserAPI(reqHeaders)
        setPurchaseBooks(book.data.books)
    }
    catch(err)
    {
      console.log(err)
      toast.error(err.response?.data?.message || "something went wrong")
    }
  }

  return (
   
   <>
   {purchaseBooks.length ===0?
   (
      <h2 className="text-center text-xl my-10">
        No Purchase History Found
      </h2>
   ):
   (purchaseBooks.map((item)=>
    
  (
     <div key={item._id} className="bg-gray-300 p-10 rounded md:mx-50 mx-10 my-20 shadow">
    <div className='md:grid grid-cols-[3fr_1fr]'>
      {/* 75% first column */}
     

      <div>
        <h1 className='text-2xl mb-3'>{item.bookTitle}</h1>
        <h2 className="text-xl my-3">{item.author}</h2>
        <h4 className='text-lg text-red-500 mb-3'> ₹{item.discountPrice}</h4>
        <p className="text-xl">{item.abstract}</p>
        <div className="flex justify-start items-center my-3">
          {/* purchase */}
          <img width={'120px'} src='https://tse2.mm.bing.net/th/id/OIP.GjzK0PPXeuh4xDHgBG8JuAHaE7?r=0&w=1472&h=980&rs=1&pid=ImgDetMain&o=7&rm=3' alt='purchase image' className='mr-10'/>
         
        </div>
      </div>

       {/* 25% second column */}
      <div>
     <img style={{height:'40vh',width:'40vh'}} src={item.imageURL} alt={item.bookTitle} />
   
      </div>
    </div>

    </div>
  )))
}
   
   </>
  )
}

export default Purchase
