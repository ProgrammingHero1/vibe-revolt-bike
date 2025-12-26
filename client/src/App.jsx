import React, { useState, useCallback } from 'react'
import { Outlet } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import { ToastContainer } from './components/Toast'
import CelebrationOverlay from './components/CelebrationOverlay'

export default function App() {
  const [toasts, setToasts] = useState([])
  const [celebration, setCelebration] = useState({ show: false, productName: '' })

  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
  }, [])

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }, [])

  const showCelebration = useCallback((productName) => {
    setCelebration({ show: true, productName })
  }, [])

  const hideCelebration = useCallback(() => {
    setCelebration({ show: false, productName: '' })
  }, [])

  // Make toast and celebration available globally
  React.useEffect(() => {
    window.showToast = (message, type = 'success') => {
      addToast(message, type)
    }
    window.showCelebration = (productName) => {
      showCelebration(productName)
    }
  }, [addToast, showCelebration])

  return (
    <div className="app-root">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      <CelebrationOverlay 
        show={celebration.show} 
        productName={celebration.productName}
        onComplete={hideCelebration}
      />
    </div>
  )
}
