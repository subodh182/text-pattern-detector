import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Layout from './layouts/Layout'
import Dashboard from './pages/Dashboard'
import { ThemeProvider } from './context/ThemeContext'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <BrowserRouter>
        <Toaster 
          position="bottom-right"
          toastOptions={{
            className: '!bg-white/80 dark:!bg-[#111827]/80 !backdrop-blur-xl !text-gray-900 dark:!text-white !border !border-gray-200 dark:!border-gray-800 !shadow-xl !rounded-xl',
          }} 
        />
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="*" element={<Dashboard />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>,
)
