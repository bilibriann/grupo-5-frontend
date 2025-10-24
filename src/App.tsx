//import { useState } from 'react'
import { Route, Routes } from 'react-router'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import QuizPage from './pages/QuizPage'
import CatalogPage from './pages/CatalogPage'
import LoginPage from './pages/LoginPage'
import AccountPage from './pages/AccountPage'
import ProductPage from './pages/ProductPage'
import CartPage from './pages/CartPage'

export default function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<MainLayout/>}>
          <Route index element={<Home />}></Route>
          <Route path='login' element={<LoginPage />} ></Route>
          <Route path='new-account' element={<AccountPage />} ></Route>
          <Route path='quiz' element={<QuizPage />} ></Route>
          <Route path='catalog' element={<CatalogPage />} ></Route>
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
        </Route>
      </Routes>
    </>
  )
}
