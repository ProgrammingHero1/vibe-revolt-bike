import React, { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose()
    }, 3500)
    return () => clearTimeout(timer)
  }, [onClose])

  const icons = {
    success: '🎉',
    error: '❌',
    info: 'ℹ️',
    cart: '🛒'
  }

  return (
    <motion.div
      className={`toast toast-${type}`}
      initial={{ opacity: 0, y: -100, scale: 0.3 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <motion.div
        className="toast-icon"
        animate={{
          rotate: [0, -10, 10, -10, 0],
          scale: [1, 1.2, 1.2, 1.2, 1]
        }}
        transition={{ duration: 0.5 }}
      >
        {icons[type]}
      </motion.div>
      <div className="toast-content">
        <div className="toast-title">Success!</div>
        <div className="toast-message">{message}</div>
      </div>
      <button className="toast-close" onClick={onClose}>✕</button>
      
      {/* Confetti particles */}
      {type === 'success' && (
        <div className="confetti-container">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="confetti"
              initial={{ opacity: 1, scale: 0 }}
              animate={{
                opacity: 0,
                scale: 1,
                x: [0, (Math.random() - 0.5) * 100],
                y: [0, (Math.random() - 0.5) * 100],
              }}
              transition={{ duration: 0.8, delay: 0.1 * i }}
              style={{
                left: '50%',
                top: '50%',
                position: 'absolute'
              }}
            >
              {['🎊', '✨', '⭐', '💫', '🌟'][Math.floor(Math.random() * 5)]}
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  )
}

export function ToastContainer({ toasts, removeToast }) {
  return (
    <div className="toast-container">
      <AnimatePresence>
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}
