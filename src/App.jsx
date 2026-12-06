
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './users/pages/Home'
import Contact from './users/pages/Contact'
import Books from './users/pages/Books'
import Profile from './users/pages/Profile'
import View from './users/pages/View'
import Auth from './pages/Auth'
import Pnf from './pages/Pnf'
import AdminCollections from './admin/pages/AdminCollections'
import AdminHome from './admin/pages/AdminHome'
import AdminProfile from './admin/pages/AdminProfile'
import Preloader from './components/Preloader'
import { useState,useContext,useEffect } from 'react'
 import { ToastContainer} from 'react-toastify';
import PaymentError from './users/pages/PaymentError'
import PaymentSuccess from './users/pages/PaymentSuccess'
import { GoogleOAuthProvider } from '@react-oauth/google'
import { routeGuardContext } from './contextAPI/GuardContext'
function App() {
  const {role}=useContext(routeGuardContext)
  const[loading,setLoading] = useState(true)


  useEffect(() => {
    const timer = setTimeout(() => {
        setLoading(false)
    }, 6500)

    return () => clearTimeout(timer)
}, [])

  return (

    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      <>
  
   <Routes>
    <Route path='/' element={loading?<Preloader/>:<Home/>}/>
    <Route path='/login' element={<Auth/>}/>
    <Route path='/register' element={<Auth insideRegister={true}/>}/>
    <Route path='/contact' element={<Contact/>}/>
    <Route path='/books' element={<Books/>}/>
    

    {role === 'user' && (
      <> 
      <Route path='/user/profile' element={<Profile/>}/> 
     <Route path='/book/:id/view' element={<View/>}/>
     <Route path='/user/payment-error' element={<PaymentError/>}/>
     <Route path='/user/payment-success' element={<PaymentSuccess/>}/>
      </>
    )}
    
{role === 'admin' && (<>
      <Route path='/admin/home' element={<AdminHome/>}/> 

      <Route path='/admin/profile' element={<AdminProfile/>}/> 
      
      <Route path='/admin/collections' element={<AdminCollections/>}/>

</>)}


      <Route path='/*' element={<Pnf/>}/>
   </Routes>
   <ToastContainer
    position="top-right"
    autoClose={3000}
    theme="colored"
    newestOnTop
    closeOnClick
    pauseOnHover={false}
    pauseOnFocusLoss={false}
/>
    </>
    </GoogleOAuthProvider>
  )
}

export default App
