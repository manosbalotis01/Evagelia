import { useState, useEffect, useCallback } from 'react'

export function useCarousel(length: number, intervalMs = 6000) {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const goTo = useCallback(
    (next: number, dir: number) => {
      setDirection(dir)
      setIndex((next + length) % length)
    },
    [length]
  )

  useEffect(() => {
    if (length <= 1) return
    const timer = setInterval(() => {
      goTo(index + 1, 1)
    }, intervalMs)
    return () => clearInterval(timer)
  }, [index, goTo, intervalMs, length])

  return { index, direction, goTo }
}
