import React from 'react'
import Home from './pages/Home'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={'/'} element={<Home />} />
        {/* <Route path={'/works'} element={<Works />} />
        <Route path={'/design'} element={<Design />} /> */}
      </Routes>
    </BrowserRouter>
  )
}

export default App