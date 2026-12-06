import React, { useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { FaBars } from "react-icons/fa";
import { useState } from "react";
import { Link, useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getAllBookAPI } from '../../services/allAPI';

function Books() {
// radio button open or close
  const[categoryList,setCategoryList]=useState(false)
  
  const[token,setToken]=useState("")
// call view all book
const[allBooks,setAllBooks]=useState([])
// all bookinte backup edukkan
const[backupAllBooks,setBackupAllBooks]=useState([])
// bookinte category edukkan



const[allBookUniqueCategories,setAllBookUniqueCategories]=useState([])
// user select cheytha category store cheyyan
const[userSelectedCategories,setUserSelectedCategories]=useState("all")
// check token
useEffect(()=>
{
  if(sessionStorage.getItem("token"))
{
   const result=sessionStorage.getItem("token")
   setToken(result)
  }
},[])
// call getallbook api
useEffect(()=>
{
  if(token)
  {
    getAllBook()
  }
},[token])

const getAllBook=async()=>
{
  try{
    const result=await getAllBookAPI()
    
    if(result.status ===200)
    {
      // store all books
      setAllBooks(result.data.book)
      // store original books
      setBackupAllBooks(result.data.book)
      // extract categories
      const categories=result.data.book.map((item)=>item.category?.trim())
      // remove duplicate categories
      const uniqueCategories=new Set(categories)
      setAllBookUniqueCategories([...uniqueCategories])
    }

  }
  catch(err)
  {
    console.log(err)
    toast.error(err.response?.data?.message ||  "Something went wrong")
  }
}
// url il ninnu search value separate cheyth edukkan
const [searchParams]=useSearchParams()
const searchKey=searchParams.get("search") || ""
// search cheytha value store cheyya
  const[searchInput,setSearchInput]=useState(searchKey)
// array.filter((item) => {
//   return condition
// })
// item means allbookil oro book 
const fillteredBooks=allBooks.filter((item)=>
{
  return item.bookTitle.toLowerCase().includes(searchInput.toLowerCase())
})
// category filter function
const filterBooksByCategory=(category)=>
{
  setUserSelectedCategories(category)
  if(category === "all")
  {
    setAllBooks(backupAllBooks)
  }
  else
  {
    const filteredCategoryBooks= backupAllBooks.filter((item)=>item.category?.trim()===category)
 setAllBooks(filteredCategoryBooks)
  }
}
  return (
    <>
      <Header/>
    {token?
    (
      <>
    <div className="flex flex-col justify-center items-center my-5">
      {/* Title */}
    <h1 className='text-3xl font-bold my-5'>All Books</h1>
    {/* Search Box */}
   <div className='flex my-5'> 
    <input value={searchInput} onChange={(e)=>setSearchInput(e.target.value)} type="text" placeholder="Search By Title..." className='border p-2 px-18 border-gray-400'/>
    
    <button className='bg-black text-white px-4'>Search</button>
    </div>
    </div>
    {/* book and filter grid */}
     <div className="md:grid grid-cols-4">

{/* filter */}
  <div className="col-span-1">
      <div className="flex justify-between">
      <h1 className='text-2xl font-bold px-3 py-4'>Filter</h1>
      <button className='md:hidden text-2xl mr-5 ' onClick={()=>setCategoryList(!categoryList)}><FaBars /></button>
      </div>
        {/* filter option */}
        <div className={categoryList?"block":"md:block hidden"}>
          {/* category 1 */}
          <div className="px-5 text-lg font-semibold m-3">
            <input type="radio" name="filter" id='all' checked={userSelectedCategories === "all"} onChange={()=>filterBooksByCategory("all")}/>
            <label htmlFor="all" className='ms-3'>All</label>
          </div>
          {/* book category */}
     {allBookUniqueCategories.map((category,index)=>
    (
       <div key={index} className="px-5 text-lg font-semibold m-3">
            <input type="radio" name="filter" id={`category-${index}`} checked={userSelectedCategories === category} onChange={()=>filterBooksByCategory(category)}/>
            <label htmlFor={`category-${index}`} className='ms-3'>{category}</label>
          </div>
    ))}
        </div>
  </div>
  {/* books show page */}

        <div className="col-span-3">
          <div className='grid grid-cols-1 md:grid-cols-4 px-7 gap-10'>
           {/* repeated the stored books */}
            {
              fillteredBooks.length>0?
              (
                fillteredBooks.map((item)=>
                (
                  <div key={item._id} className='shadow rounded flex justify-center items-center flex-col mb-15'>
              <div className="w-full h-64 flex justify-center items-center">
    <img
      src={item.imageURL}
      alt={item.bookTitle}
      className="w-full h-full object-contain"
    />
  </div>

              {/* Author Name */}
  <h1 className="text-xl text-blue-500 font-bold py-2 text-center min-h-16 flex items-center justify-center">
    {item.author}
  </h1>

  {/* Book Title */}
  <h2 className="text-lg py-2 text-center min-h-10 flex items-center justify-center">
    {item.bookTitle}
  </h2>
              <Link to={`/book/${item._id}/view`} className='bg-black p-2 text-white px-5 text-lg mb-6 rounded'>View</Link>
            </div>
                )
               
              )
            ):(
              <p>No Books Found</p>
            )
            }
          



          </div>

        </div>
    </div>
      </>
    ):(
      <>{/* not login book page */}
     {/* login cheythavarkk ulla page */}
<div className='flex justify-center items-center flex-col min-h-screen '>
  <img src="https://cdn.pixabay.com/animation/2023/06/13/15/12/15-12-30-710_512.gif" alt="Lock" className='w-70 pt-25'/>
  <p className='text-xl my-20'>Please <Link className='text-blue-800 underline mx-1' to={'/login'}>Login</Link>  To Explore More !!!</p>
</div>



      </>
    )}

      
       
      <Footer/>
    </>
  )
}

export default Books
