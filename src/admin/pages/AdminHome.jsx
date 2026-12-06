import React, { useEffect, useState } from 'react'
import AdminHeader from '../../admin/components/AdminHeader'
import AdminSideBar from '../../admin/components/AdminSideBar'
import Footer from '../../components/Footer'
import { FaBook, FaUser } from 'react-icons/fa'
import { FaUserTie } from 'react-icons/fa'
import { FaMoneyBillWave } from 'react-icons/fa'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,Pie
} from 'recharts';
import { adminDasboardCountAPI,  adminDashboardChartAPI } from '../../services/allAPI'

function AdminHome() {

const[chartData,setChartData]=useState([])
// display count
const [dashboardData,setDashboardData]=useState({
  bookCount: 0,
  userCount: 0,
  pendingBookCount: 0,
  totalrevenue: 0
})
useEffect(() =>
{
    getDashboardDetails()
    getDashboardChartDetails()
}, [])

const getDashboardDetails =async()=>
{
  const token=sessionStorage.getItem("adminToken")
  if(!token)
  {
    return toast.warning("Token is missing")
  }
  const reqHeaders=
  {
    Authorization:`Bearer ${token}`
  }
  try
  {
    const result=await adminDasboardCountAPI(reqHeaders)
    console.log(result.data)
    if(result.status === 200)
    {
      setDashboardData(result.data)
    }
  }
  catch(err)

    {
      console.log(err)
    }
}
const getDashboardChartDetails = async () =>
{
    const token = sessionStorage.getItem("adminToken")

    console.log("Admin Token:", token)

    if (!token)
    {
        console.log("Admin token missing")
        return
    }

    const reqHeaders = {
        Authorization: `Bearer ${token}`
    }

    try
    {
        const result = await adminDashboardChartAPI(reqHeaders)

        console.log("Chart API Status:", result.status)
        console.log("Chart API Response:", result.data)

        if (result.status === 200)
        {
            setChartData(result.data.monthlyData)
        }
    }
    catch(err)
    {
        console.log("Chart API Error:", err.response?.data || err.message)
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
    {/* category */}
    <div className="md:grid grid-cols-4 gap-10">
      {/* block 1 */}
      <div className="my-5 md:my-0 ">
        {/* icon */}
        <div className='bg-green-100 p-4 flex gap-3 justify-center items-center rounded'>
      <FaBook className='text-4xl'/>
{/* content */}
    <div className='ms-3 my-4'>
      <h3 className='text-xl'>Books</h3>
      <h2 className='text-2xl'>{dashboardData.bookCount}</h2>
    </div>
  </div>
</div>

      {/* block 2 */}
       <div className="my-5 md:my-0 ">
        {/* icon */}
        <div className='bg-red-100 p-4 flex gap-3 justify-center items-center rounded'>
      <FaUser className='text-4xl'/>
{/* content */}
    <div className='ms-3 my-4'>
      <h3 className='text-xl'> Users</h3>
      <h2 className='text-2xl'>{dashboardData.userCount}</h2>
    </div>
  </div>
</div>
      {/* block 3 */}
          <div className="my-5 md:my-0 ">
        {/* icon */}
        <div className='bg-blue-200 p-4 flex gap-3 justify-center items-center rounded'>
      <FaUserTie className='text-4xl'/>
{/* content */}
    <div className='ms-3 my-4'>
      <h3 className='text-xl'>Pending Books</h3>
<h2 className='text-2xl'>{dashboardData.pendingBookCount}</h2>
    </div>
  </div>
</div>
      {/* block 4 */}
        <div className="my-5 md:my-0 ">
        {/* icon */}
        <div className='bg-green-100 p-4 flex gap-3 justify-center items-center rounded'>
      <FaMoneyBillWave className='text-4xl'/>
{/* content */}
    <div className='ms-3 my-4'>
     <h3 className='text-xl'>Revenue</h3>
<h2 className='text-2xl'>₹{dashboardData.totalrevenue}</h2>
    </div>
  </div>
</div>
    </div>
    {/* chart title */}
    <div className="md:grid grid-cols-2 mt-5">
      <h1 className='text-xl font-bold'>Monthly Revenue (Bar Chart)</h1>
      <h1 className='text-xl font-bold'>Monthly Purchase Analysis (Pie Chart)</h1>
    </div>
    {/* chart */}
    <div className="md:grid grid-cols-2 md:my-3 my-5">
      {/* bar chart */}
 
{/* Bar Chart */}
<div className="min-w-0 w-full h-[300px]">
  <ResponsiveContainer width="100%" height="100%">
    <BarChart
      data={chartData}
      margin={{
        top: 10,
        right: 20,
        left: 10,
        bottom: 10,
      }}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="month" />
      <YAxis />
      <Tooltip />
      <Legend />
      <Bar
        dataKey="revenue"
        name="Monthly Revenue"
        fill="#8884d8"
        radius={[10, 10, 0, 0]}
      />
    </BarChart>
  </ResponsiveContainer>
</div>

 {/* pie chart */}
 <ResponsiveContainer width="100%" height={300}>
    <PieChart>
        <Pie
            data={chartData}
            dataKey="purchases"
            nameKey="month"
            cx="50%"
            cy="50%"
            outerRadius="75%"
            fill="#82ca9d"
            stroke="white"
            label
        />

        <Tooltip />
        <Legend />
    </PieChart>
</ResponsiveContainer>
    </div>
      </div>
    </div>
    <Footer/>
    </>
  )
}

export default AdminHome
