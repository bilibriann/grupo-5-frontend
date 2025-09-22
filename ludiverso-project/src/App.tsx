//import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import QuizPage from './pages/QuizPage'
import CatalogPage from './pages/CatalogPage'

export default function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<MainLayout/>}>
          <Route index element={<Home />}></Route>
          <Route path='quiz' element={<QuizPage />} ></Route>
          <Route path='catalog' element={<CatalogPage />} ></Route>
        </Route>
      </Routes>
    </>
  )
}
