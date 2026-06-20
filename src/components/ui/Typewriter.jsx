import { useEffect, useState } from 'react'

/**
 * Cycles through `words`, typing and deleting each one.
 */
export default function Typewriter({
  words,
  typingSpeed = 55,
  deletingSpeed = 30,
  pauseDuration = 1800,
}) {
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState('')
  const [phase, setPhase] = useState('typing') // typing | pausing | deleting

  useEffect(() => {
    const current = words[wordIndex % words.length]
    let timeout

    if (phase === 'typing') {
      if (text.length < current.length) {
        timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), typingSpeed)
      } else {
        timeout = setTimeout(() => setPhase('pausing'), pauseDuration)
      }
    } else if (phase === 'pausing') {
      timeout = setTimeout(() => setPhase('deleting'), 200)
    } else if (phase === 'deleting') {
      if (text.length > 0) {
        timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), deletingSpeed)
      } else {
        timeout = setTimeout(() => {
          setWordIndex((i) => (i + 1) % words.length)
          setPhase('typing')
        }, 0)
      }
    }

    return () => clearTimeout(timeout)
  }, [text, phase, wordIndex, words, typingSpeed, deletingSpeed, pauseDuration])

  return (
    <span>
      {text}
      <span className="ml-0.5 inline-block w-[2px] translate-y-[2px] animate-caret bg-neon-cyan align-middle" style={{ height: '1.1em' }} />
    </span>
  )
}
