import { useEffect, useState } from 'react'
import { useDispatch } from "react-redux"
import './App.css'
import authService from "./appwrite/auth"
import { login, logout } from './reduxConfig/slices/AuthSlice.js'
import { Footer, Header } from "./components/index.js"
import { Outlet } from 'react-router'

function App() {
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()

  useEffect(() => {
    authService.getCurrentUser()
      .then((userData) => {
        if (userData) {
          dispatch(login({ userData: userData }))
        } else {
          dispatch(logout())
        }
      })
      .finally(() => setLoading(false))
  }, [])

  return !loading ? (
    <div className='min-h-screen flex flex-wrap content-between bg-gray-500'>
      <div className="w-full block">
        <Header />
        <Outlet />
        <Footer />
      </div>
    </div>
  ) : null
}

export default App
