import React from 'react'
import { FaInstagram } from "react-icons/fa";
import { CiFacebook } from "react-icons/ci";
import { CiTwitter } from "react-icons/ci";
import { FaWhatsapp } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
function Footer() {
  return (
    <div>
      <div style={{backgroundColor:"#1D2235"}} className=" w-full grid md:grid-cols-3 grid-cols-1 justify-center items-center text-white 
      ">
        {/* first grid */}
        <div  className='flex-col  text-wrap text-justify text-xl gap-5'>
          <h1 className=' my-7 md:mb-5 ml-5'>ABOUT US</h1>
<p className='md:ml-5 mx-5'>Welcome to Bookstore, your one-stop destination for books across all
    genres. Discover bestselling titles, timeless classics, and inspiring
    reads delivered right to your doorstep.</p>
        </div>
        {/* second grid */}
        <div className='flex justify-center flex-col text-white  md:my-5 my-5'>
          <h1 className='mb-5 text-xl ml-5'>NEWS LETTER</h1>
<p className='ml-5 text-lg mb-3'>Stay updated with our latest trends.</p>
<div className='flex'>
  <input type="text" style={{width:'300px'}} className='placeholder-gray-500 bg-white ml-5 p-3' placeholder='Email ID' /> <button className='bg-yellow-500 px-4'><FaArrowRight />
</button>
</div>
        </div>
        {/* third grid */}
        <div className='text-white gap-3  pl-5 md:my-5 my-5'>
          <h1 className='text-xl mb-4'>FOLLOW US</h1>
          <h4 className='text-lg'>Let us be social</h4>
          <p className='flex gap-3 text-2xl  mt-5'><FaInstagram />
          <CiFacebook />
          <CiTwitter />
          <FaWhatsapp /></p>
        </div>
          <div style={{backgroundColor:'black'}} className="text-center w-full py-5 text-gray-300 text-sm md:max-w-10xl ">
        Copyright © 2026 All Rights Reserved | This website is made with ❤️ by
        <span className="text-yellow-400 font-semibold"> Bookstore</span>
      </div>
      </div>
    </div>
  )
}

export default Footer
