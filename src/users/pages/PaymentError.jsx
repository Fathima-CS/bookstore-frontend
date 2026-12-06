import React from 'react'
import Footer from '../../components/Footer'
import Header from '../components/Header'
import { Link } from 'react-router-dom'

function PaymentError() {
  return (
    <>
<Header/>
<div className='min-h-screen grid md:grid-cols-2'>

<div className='flex justify-center items-center flex-col '>
    <h1 className='text-4xl font-bold text-red-500 mb-5'>Sorry...Payment Failed !!!</h1>
<p className='mb-3 text-xl'>
  We apologize for the inconvenience caused.
</p>
<p className='mb-3 text-lg'>Your payment could not be completed.</p>
<p className='mb-3 text-lg'>Please try again later...</p>

<Link to='/books' className='border p-2 rounded bg-red-600 text-white'>Explore More Books!!!</Link>

</div>
<div className='flex justify-center items-center'>
<img src='https://cdn.dribbble.com/userupload/21333154/file/original-d373e3fc29335ed66389a37c09208855.gif' alt='payment failed' className='w-full max-w-2xl'/>
    
</div>


</div>
<Footer/>
    </>
  )
}

export default PaymentError