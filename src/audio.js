let context
let enabled = false

export function play(notes = [620], volume = 0.034) {
  if (!enabled || !context) return
  const t = context.currentTime
  notes.forEach((freq, i) => {
    const start = t + i * 0.085
    const oscillator = context.createOscillator()
    const gain = context.createGain()
    oscillator.frequency.value = freq
    gain.gain.setValueAtTime(0.0001, start)
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.006)
    gain.gain.exponentialRampToValueAtTime(0.0001, start + (notes.length === 1 ? 0.1 : 0.36))
    oscillator.connect(gain).connect(context.destination)
    oscillator.start(start)
    oscillator.stop(start + 0.4)
  })
}

export function toggleAudio() {
  context ||= new (window.AudioContext || window.webkitAudioContext)()
  enabled = !enabled
  if (enabled) {
    context.resume()
    play([523, 659, 784])
  }
  return enabled
}
