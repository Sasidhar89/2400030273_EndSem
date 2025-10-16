import React from 'react'
import Kids from './Kids'
import Electronics from './Electronics'
import { Link, Route, Routes } from 'react-router-dom'

const Master = () => {
  return (
    <div>
      <h1>Welcome to LK</h1>
      <Link to="/electronics">Electronics:</Link><br /><br />
      <Link to="/kids">Kids:</Link><br /><br />
      <Link to="/fashion">Fashion:</Link><br /><br />

    <Routes>
      <Route path='/electronics' element={<Electronics></Electronics>}></Route>
      <Route path='/kids' element={<Kids></Kids>}></Route>
      <Route path='/fashion' element={<Fashion></Fashion>}></Route>
    </Routes>
    </div>

  )
}

export default Master
