import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { FaSearch } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getLatestViewBookAPI } from '../../services/allAPI';

function Home() {
  const[searchKey,setSearchkey]=useState("")
  const [token,setToken]=useState("")
  const navigate=useNavigate();
  // inputfieldil value type cheythitt book view cheyukka-book.jsxil
  // login check cheyyuka
  useEffect(()=>
  {
    if(sessionStorage.getItem("token"))
    {
      const token=sessionStorage.getItem("token")
      setToken(token)
    }
  },[])

  const handleSearch=()=>
    // type cheytha value space or empty string check cheyya
  {
   if(!searchKey.trim())
   {
    toast.warning("Please provide a Book Title here")
   }
  //  login cheythitt undonn check cheyukka
   else if(!token)
   {
    toast.warning("Please Login to search Book");
    setTimeout(()=>
    {
      navigate('/login')
    },1500)
   }
   else{
    navigate(`/books?search=${encodeURIComponent(searchKey.trim())}`)
   }
  }

  // 2 latest book view viewAllLatestBooks()
  const [latestBook,setLatestBook]=useState([])

  // fetch book getlatestBookView
  useEffect(()=>
 {
  getlatestBookView()
 },[])
  // api call 
   const getlatestBookView=async()=>
   {
    try{
       const result=await getLatestViewBookAPI()
       if(result.status === 200)
       {
        setLatestBook(result.data.book)
       }
    }
    catch(err)
    {
      console.log(err);
      toast.error(err.response?.data?.message || "Something went wrong")
    }
   }
  return (
    <>
      <Header/>
      <div>
        {/* landing part-search option */}
        <div style={{height:'605px'}} className='bg-[url(/bg-landing.png)] bg-cover bg-no-repeat'> 
        <div style={{height:'605px',backgroundColor:"rgba(0,0,0,0.5"}} className='text-white flex justify-center items-center flex-col'>
          <h1 className='text-4xl font-bold mb-3 tracking-wider'>Wonderful Gifts</h1>
          <p className='text-2xl mb-5'>Gift your family and friends a book</p>
         <div className=" relative flex items-center">

           <input type="text" value={searchKey} onChange={(e)=>setSearchkey(e.target.value)}  className='border p-3 rounded-3xl bg-white  placeholder-gray-500 text-black w-100' placeholder='Search Books Here' />

          <button onClick={handleSearch} className='absolute text-gray-500' style={{marginLeft:'360px'}}><FaSearch /></button>
         </div>
        </div>
        </div>
        {/* new arrival */}
        <section className='md:px-40 flex justify-center items-center flex-col p-5'>
          <h1 className='text-2xl font-bold mb-5 mt-5'> NEW ARRIVALS</h1>
          <h2 className='text-xl font-bold'>Explore Our Latest Collection</h2>
{/* duplicates here */}
 <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mt-5 mb-5 md:my-8'>
{/* latestbook dupicate */}
{latestBook.map((item)=>
(
 
   <div key={item._id} className='shadow rounded p-5 mt-4'>

    <img className='w-full h-64 object-contain' src={item.imageURL} alt={item.bookTitle} />

          <h1 className='text-center text-blue-500 mt-2 text-2xl'>{item.bookTitle}</h1>

          <h1 className='text-center mt-2 text-xl'>{item.author}</h1>

          <h1 className='text-center mt-2 text-xl'>$ {item.ogPrice}</h1>
      </div>
   ))}   
</div>

{/* all book link */}
<div className='my-5 '>
  <Link to={'/books'} className='border p-3 bg-blue-500 text-white'>Explore More...</Link>
</div>

        </section>
        {/* author */}
        <div className='md:grid grid-cols-2 mx-5 gap-10 my-10 py-10 px-10 '>
          {/* author content */}
          <div className='text-center'>
  <h1 className='text-2xl mb-5 font-bold'>FEATURED AUTHORS</h1>
          <h2 className='text-xl mb-5 font-bold '>Captivates With Every Word</h2>
          <p className='text-justify text-lg '>Meet our Featured Author, Michael Bennett, a celebrated writer whose extraordinary storytelling has captivated readers around the world. With a remarkable collection of bestselling novels and award-winning publications, Michael has built a reputation for creating unforgettable characters and thought-provoking stories.</p>
<p className='text-justify text-lg mt-5'>His books explore themes of hope, resilience, adventure, and human connection, making them favorites among readers of all ages. Every title reflects his dedication to quality writing and his passion for sharing meaningful experiences through literature.</p>

<p className='text-justify text-lg mt-5'>At Bookstore, we are proud to feature authors like Michael Bennett, whose work continues to inspire, entertain, and educate readers across generations. Explore his collection and discover stories that will spark your imagination and remain with you long after you've turned the final page.</p>

          </div>
          
          {/* author image */}
          <div><img src="https://img.freepik.com/premium-photo/portrait-smiling-male-author-surrounded-by-stacks-his-books_762026-63438.jpg" alt="" /></div>
        </div>
        {/* testimony */}
        <section className='text-center'>
          <h1 className='text-2xl mb-5 font-bold' >TESTIMONIALS</h1>
          <h2 className='text-xl mb-5'>See What Others Are Saying</h2>
          <div className='flex justify-center my-10 rounded'>
            {/* image */}
            <img width={'200px'} style={{borderRadius:'50%'}} src="https://tse1.mm.bing.net/th/id/OIP.VBgfP5yklrH-BUi7VZuF8gHaHQ?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" alt="" />
          </div>
          <div>
            <p className='text-xl font-bold'>Lucas Alexander</p>
            <p className=' flex mt-4 text-lg text-justify justify-center'>
              <span className='font-bold'>"Amazing Collection and Easy Navigation!"</span></p>
            <p className='text-lg mb-5 text-justify py-8 px-10 text-center'>
               Lucas Alexander is an award-winning author celebrated for his captivating storytelling and unforgettable characters. With over a decade of experience in contemporary fiction, mystery, and historical novels, he has earned the admiration of readers around the world.

Known for blending emotional depth with thrilling narratives, Lucas crafts stories that inspire, entertain, and leave a lasting impression. His works explore themes of courage, hope, love, resilience, and the power of human connection, making each book a memorable journey for readers of all ages.



When he isn't writing, Lucas enjoys traveling, researching historical cultures, and connecting with readers through book events and literary festivals. His mission is simple—to create stories that spark imagination, encourage meaningful conversations, and remind readers of the timeless joy of books.</p>
          </div>
        </section>

      </div>
      <Footer/>
    </>
  )
}

export default Home
