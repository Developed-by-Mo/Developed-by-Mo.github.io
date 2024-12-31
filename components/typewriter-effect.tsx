"use client"

import { useEffect, useState } from 'react'

export function TypewriterEffect({ text }: { text: string }) {
  const [displayText, setDisplayText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prevText => prevText + text[currentIndex])
        setCurrentIndex(prevIndex => prevIndex + 1)
      }, 100) // Adjust the speed of typing here

      return () => clearTimeout(timeout)
    }
  }, [currentIndex, text])

  return (
    <p className="mt-6 text-xl text-muted-foreground h-[3.5rem]">
      {displayText}
      <span className="animate-blink">|</span>
    </p>
  )
}

