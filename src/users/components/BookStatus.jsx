
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { viewsellerAddBokksAPI } from '../../services/allAPI'
import { deleteBookByUserAPI } from '../../services/allAPI';
function BookStatus() {

  const [sellerAddedBook,setSellerAddedBook] = useState([])

  useEffect(() => {
    getSellerBooks()
  }, [])

  const getSellerBooks = async() => {
    const token = sessionStorage.getItem("token")

    if(!token) {
      toast.info("please login again")
      return
    }

    const reqHeaders = {
      Authorization: `Bearer ${token}`
    }

    try {
      const result = await viewsellerAddBokksAPI(reqHeaders)

      if(result.status === 200) {
        setSellerAddedBook(result.data.books)
      }
    }
    catch(err) {
      console.log(err)
      toast.error(
        err.response?.data?.message || "book fetched failed"
      )
    }
  }
// deleteBookByUSer-this function userd to remove the book from backend

// 
const deleteBookUserById =async(id)=>
{
  const token=sessionStorage.getItem("token")

if(!token)
{
  toast.info("Please login again")
  return
}
const reqHeaders=
{
  Authorization:`Bearer ${token}`
}
  try
  {

 const result=await deleteBookByUserAPI(id,reqHeaders)

   if(result.status ==  200)
   {
    toast.success("Book deleted successfully")
   
  
  //  backendil ninn remove cheythtt remaining data display cheyyn frontendil
   setSellerAddedBook
   (
    sellerAddedBook.filter((item)=>item._id !== id)
   ) }
  }
  catch(err)
  {
    console.log(err)
    toast.error(err.response?.data?.message || "Something went wrong")
  }
}
  return (
    <div>

      {sellerAddedBook.map((item) => (

        <div key={item._id} className="bg-gray-300 p-10 rounded md:mx-50 mx-10 my-20 shadow">

          <div className='md:grid grid-cols-[3fr_1fr]'>

            {/* 75% first column */}
            <div>
              <h1 className='text-2xl mb-3'>{item.bookTitle}</h1>

              <h2 className="text-xl my-3">{item.author}</h2>

              <h4 className='text-lg text-red-500 mb-3'>
                ₹ {item.ogPrice}
              </h4>

              <p className="text-xl">{item.abstract}</p>

              <div className="flex justify-start items-center my-3">

                {/* approved */}
                {item.status === "available" &&
                  <img width={'120px'} src='https://pngimg.com/d/approved_PNG1.png' alt='approved image' className='mr-10'/>
                }

                {/* pending */}
                {item.status === "pending" &&
                  <img width={'120px'} src='https://st3.depositphotos.com/2274151/13456/v/450/depositphotos_134568484-stock-illustration-pending-stamp-sign-seal.jpg' alt='pending image' className='mr-10'/>
                }

                {/* sold */}
                {item.status === "sold" &&
                  <img width={'120px'} src='https://www.pngmart.com/files/7/Sold-PNG-Photo.png' alt='sold image'/>
                }

              </div>
            </div>

            {/* 25% second column */}
            <div>
              <img
                style={{height:'40vh',width:'40vh'}}
                src={item.imageURL}
                alt={item.bookTitle}
              />

             {item.status === 'available' && (
  <>
    <button
      onClick={() => deleteBookUserById(item._id)}
      className="bg-red-700 text-white p-2 rounded"
    >
      DELETE
    </button>
  </>
)}


            </div>

          </div>

        </div>

      ))}

    </div>
  )
}

export default BookStatus
