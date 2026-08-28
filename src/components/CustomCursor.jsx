import { useState, useEffect, useRef } from 'react'

const InteractiveSelectors = ['a', 'button', 'input', 'textarea', 'select', '[role="button"]', '.btn', '.project-card', '.skill-card', '.stat-card', '.cert-card', '.navbar__logo', '.navbar__links li button', '.footer__social a', '.project-card__tag', '.cert-card__link']

const CustomCursor = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [hovered, setHovered] = useState(false)
  const [visible, setVisible] = useState(true)
  const rafRef = useRef(null)
  const targetRef = useRef({ x: -100, y: -100 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      targetRef.current = { x: e.clientX, y: e.clientY }
    }

    const handleMouseLeave = () => setVisible(false)
    const handleMouseEnter = () => setVisible(true)

    const checkHover = (e) => {
      let isHovered = false
      for (const sel of InteractiveSelectors) {
        if (e.target.closest(sel)) {
          isHovered = true
          break
        }
      }
      setHovered(isHovered)
    }

    // Fast interpolation for responsive tracking
    const tick = () => {
      setPos(prev => ({
        x: prev.x + (targetRef.current.x - prev.x) * 0.7,
        y: prev.y + (targetRef.current.y - prev.y) * 0.7,
      }))
      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseover', checkHover)
    document.addEventListener('mouseenter', handleMouseEnter)
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseover', checkHover)
      document.removeEventListener('mouseenter', handleMouseEnter)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [visible])

  if (!visible) return null

  return (
    <div
      className={`custom-cursor${hovered ? ' custom-cursor--hover' : ''}`}
      style={{ left: pos.x, top: pos.y }}
      aria-hidden="true"
    >
      <div className="custom-cursor__outer" />
      <div className="custom-cursor__inner" />
    </div>
  )
}

export default CustomCursor

