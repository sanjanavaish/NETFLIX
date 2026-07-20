import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import AppRoutes from './routes/AppRoutes'

function App() {
  return (
    <BrowserRouter>
      {/* Toast notifications engine */}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#1C1C1C',
            color: '#FFFFFF',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            fontSize: '14px',
            fontFamily: 'Inter, sans-serif',
          },
          success: {
            iconTheme: {
              primary: '#E50914',
              secondary: '#FFFFFF',
            },
          },
        }}
      />
      
      {/* Dynamic page routes switcher */}
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
