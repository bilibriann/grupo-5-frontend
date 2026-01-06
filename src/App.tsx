//import { useState } from 'react'
import { Route, Routes } from 'react-router'
import MainLayout from './layouts/MainLayout'
import QuizLayout from "./layouts/QuizLayout";
import Home from './pages/Home'
import CatalogPage from './pages/CatalogPage'
import LoginPage from './pages/LoginPage'
import AccountPage from './pages/AccountPage'
import ProductPage from './pages/ProductPage'
import CartPage from './pages/CartPage'

import QuizIntroPage from './pages/quiz/QuizIntroPage'
import QuizQuestionPage from './pages/quiz/QuizQuestionPage'

export default function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<MainLayout/>}>
          <Route index element={<Home />}></Route>
          <Route path='login' element={<LoginPage />} ></Route>
          <Route path='new-account' element={<AccountPage />} ></Route>
          <Route path='/quiz' element={<QuizLayout />} ></Route>
          <Route path='catalog' element={<CatalogPage />} ></Route>
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
        </Route>

        <Route path="/quiz" element={<QuizLayout/>}>
          <Route index element={<QuizIntroPage />} />
          <Route path="q/:step" element={<QuizQuestionPage />} />
        </Route>
      </Routes>
    </>
  )
}
