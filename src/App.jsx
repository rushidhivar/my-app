import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Layout from './components/layouts/Layout'
import Home from './components/website/Home'
import Login from './components/website/Login'
import Sign_up from './components/website/Sign_up'
import UserLayouts from './components/user/UserLayouts'
import userDahsboard from './components/user/userDahsboard'


function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' Component={Layout}>
            <Route index Component={Home} />
            <Route path='/login' Component={Login} />
            <Route path='/signup' Component={Sign_up} />
          </Route>
          {/* uers */}
          <Route path='/user' Component={UserLayouts}>
          <Route index Component={userDahsboard} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
