import React, { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { playSuccessSound } from '../utils/celebrationSound'

export default function CelebrationOverlay({ show, productName, onComplete }) {
  const audioRef = useRef(null)

  useEffect(() => {
    if (show) {
      // Try to play audio file first, fallback to generated sound
      if (audioRef.current) {
        audioRef.current.volume = 0.3
        audioRef.current.play().catch(() => {
          // If audio file fails, use Web Audio API generated sound
          playSuccessSound()
        })
      } else {
        playSuccessSound()
      }
    }
  }, [show])

  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onComplete()
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [show, onComplete])

  const ribbonColors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2']
  
  const createRibbons = () => {
    return Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      color: ribbonColors[i % ribbonColors.length],
      startX: Math.random() * 100,
      delay: Math.random() * 0.3
    }))
  }

  const createConfetti = () => {
    return Array.from({ length: 60 }).map((_, i) => ({
      id: i,
      emoji: ['🎉', '🎊', '✨', '⭐', '💫', '🌟', '🎈', '🏆'][Math.floor(Math.random() * 8)],
      startX: Math.random() * 100,
      delay: Math.random() * 0.5,
      duration: 2 + Math.random() * 1,
      rotation: Math.random() * 360
    }))
  }

  const ribbons = createRibbons()
  const confetti = createConfetti()

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="celebration-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Background overlay */}
          <motion.div
            className="celebration-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Ribbons */}
          {ribbons.map((ribbon) => (
            <motion.div
              key={`ribbon-${ribbon.id}`}
              className="ribbon"
              style={{
                left: `${ribbon.startX}%`,
                background: `linear-gradient(180deg, ${ribbon.color}, ${ribbon.color}dd)`
              }}
              initial={{ y: -100, rotateZ: -45, opacity: 0 }}
              animate={{
                y: window.innerHeight + 100,
                rotateZ: 45,
                opacity: [0, 1, 1, 0]
              }}
              transition={{
                duration: 2.5,
                delay: ribbon.delay,
                ease: 'easeInOut'
              }}
            />
          ))}

          {/* Confetti */}
          {confetti.map((item) => (
            <motion.div
              key={`confetti-${item.id}`}
              className="confetti-particle"
              style={{ left: `${item.startX}%` }}
              initial={{ y: -50, opacity: 0, scale: 0, rotate: 0 }}
              animate={{
                y: window.innerHeight + 50,
                opacity: [0, 1, 1, 0],
                scale: [0, 1.5, 1, 0.5],
                rotate: item.rotation
              }}
              transition={{
                duration: item.duration,
                delay: item.delay,
                ease: 'easeOut'
              }}
            >
              {item.emoji}
            </motion.div>
          ))}

          {/* Center message */}
          <motion.div
            className="celebration-message"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
          >
            <motion.div
              className="celebration-icon"
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0]
              }}
              transition={{ duration: 0.6, repeat: 1 }}
            >
              🎉
            </motion.div>
            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Woohoo! Added to Cart!
            </motion.h2>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {productName}
            </motion.p>
            <motion.div
              className="celebration-badge"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4, type: 'spring', stiffness: 300 }}
            >
              <span className="badge-icon">🏆</span>
              <span>You're getting closer to your dream ride!</span>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
