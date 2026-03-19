import { useState, useEffect } from "react"

export default function TypeWriter({ text, speed = 60 }) {
  const [displayed, setDisplayed] = useState("")
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayed(prev => prev + text[index])
        setIndex(prev => prev + 1)
      }, speed)
      return () => clearTimeout(timeout)
    }
  }, [index, text, speed])

  return (
    <span>
      {displayed}
      {index < text.length && (
        <span className="animate-pulse text-cyan-400">|</span>
      )}
    </span>
  )
}