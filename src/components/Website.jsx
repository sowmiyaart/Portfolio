import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { lazy } from 'react'
const HeroPort= lazy(()=> import('./HeroPort'))
const Project= lazy(()=> import('./Project'))
const About= lazy(()=> import('./About'))

function Website() {
  return (
    <BrowserRouter>
      <Routes>
          <Route path='/' element={<HeroPort/>}/>
          <Route path='/project' element={<Project/>}/>
          <Route path='/about' element={<About/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default Website