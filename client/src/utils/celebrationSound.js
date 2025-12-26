// Generate celebration sound using Web Audio API as fallback
export function playSuccessSound() {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)()
    
    // Create oscillators for a pleasant chime
    const playChime = (frequency, startTime, duration) => {
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()
      
      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)
      
      oscillator.frequency.value = frequency
      oscillator.type = 'sine'
      
      gainNode.gain.setValueAtTime(0.3, startTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + duration)
      
      oscillator.start(startTime)
      oscillator.stop(startTime + duration)
    }
    
    // Play a pleasant melody (C major chord arpeggio)
    const now = audioContext.currentTime
    playChime(523.25, now, 0.3)        // C5
    playChime(659.25, now + 0.1, 0.3)  // E5
    playChime(783.99, now + 0.2, 0.4)  // G5
    
  } catch (error) {
    console.log('Audio playback not supported:', error)
  }
}
