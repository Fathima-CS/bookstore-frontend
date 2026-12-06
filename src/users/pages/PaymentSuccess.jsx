import React from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { Link } from 'react-router-dom'

function PaymentSuccess() {
  return (
    <>
    <Header/>
    <div className='min-h-screen grid md:grid-cols-2'>
  <div className='flex justify-center items-center flex-col'>
 <h1 className='text-4xl font-bold text-green-600 mb-5'>
            Congratulations !!!
          </h1>

          <p className='mb-3 text-xl'>
            Thank you for purchasing from BookStore.
          </p>

          <p className='mb-3 text-lg'>
            Your payment was successful.
          </p>

          <p className='mb-3 text-lg'>
            Hope you have a good time with us...
          </p>

          <Link
            to='/books'
            className='border p-2 rounded bg-green-600 hover:bg-green-700 text-white'
          >
            Explore More Books!!!
          </Link>
  </div>
  <div className='flex justify-center items-center'>
    <img src="https://i.pinimg.com/originals/0d/e4/1a/0de41a3c5953fba1755ebd416ec109dd.gif" alt=" payment success" className='w-full max-w-2xl' />
  </div>

    </div>
    <Footer/>
    
    </>
  )
}

export default PaymentSuccess