import React from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from './component/Register';
import Login from './component/Login';
import Dashboard from './component/Dashboard';
const App = () => {
  return (
    <>
    
 
   
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />

      </Routes>
   
    </>
  )
}

export default App