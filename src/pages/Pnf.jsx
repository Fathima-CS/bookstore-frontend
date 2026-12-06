import React from 'react'
import { Link } from 'react-router-dom'
function Pnf() {
  return (
    <div className='h-screen flex flex-col justify-center items-center'>
      
      <img src="https://www.bing.com/th/id/OGC.751c7a5785465c018e645eddd6c9902c?r=0&o=7&pid=1.7&rm=3&rurl=https%3a%2f%2fi.pinimg.com%2foriginals%2f11%2fdc%2f96%2f11dc96d2e4daca3ea8ff6aa41299b5e1.gif&ehk=g%2bgHKVX7dilTmtcvCmwzAuKQ8ztXXSv71Xk7%2bM0avLg%3d" alt="" width="40%"  />
      <Link to={'/'} className='btn btn-primary p-3 mt-5 shadow text-lg'>Go To Home</Link>
    </div>
  )
}

export default Pnf
