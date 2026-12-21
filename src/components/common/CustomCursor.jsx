
import { useEffect, useState } from 'react'

function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 })
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches

    if (!isFinePointer) return

    const handleMouseMove = (event) => {
      setPosition({ x: event.clientX, y: event.clientY })
      setVisible(true)
    }

    const handleMouseLeave = () => setVisible(false)

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden h-3 w-3 rounded-full bg-accent md:block"
      style={{
        transform: `translate3d(${position.x - 6}px, ${position.y - 6}px, 0)`,
        opacity: visible ? 1 : 0,
      }}
    />
  )
}

export default CustomCursor
