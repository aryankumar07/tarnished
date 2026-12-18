'use client'

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import gsap from "gsap"
import { cn } from "../lib/utils"

/**
 * Generic "image follows the cursor" effect for lists.
 *
 * Usage:
 *   <HoverImageList>
 *     {items.map(item => (
 *       <HoverImageItem key={item.id} image={item.image} alt={item.title}>
 *         ...your row markup...
 *       </HoverImageItem>
 *     ))}
 *   </HoverImageList>
 *
 * Or, to attach to your own element instead of a wrapper div:
 *   const hover = useHoverImage(item.image, item.title)
 *   <li {...hover}>...</li>
 *
 * Items with an empty/missing image (or an image that fails to load) simply show nothing.
 * The effect is disabled on touch / no-hover devices.
 */

type HoverImageContextValue = {
  show: (src: string, alt: string, e: React.MouseEvent) => void
  hide: () => void
}

const HoverImageContext = createContext<HoverImageContextValue | null>(null)

interface HoverImageListProps {
  children: React.ReactNode
  className?: string
  /** Classes for the floating image (size, border, radius...). */
  imageClassName?: string
  /** Offset of the image from the cursor in px. Default centers the image on the cursor. */
  offset?: { x: number; y: number }
  /** Seconds the image takes to catch up with the cursor. */
  followDuration?: number
  /** Max tilt (deg) applied based on horizontal cursor velocity. 0 disables tilt. */
  maxRotation?: number
}

export const HoverImageList = ({
  children,
  className,
  imageClassName,
  offset = { x: 0, y: 0 },
  followDuration = 0.6,
  maxRotation = 12,
}: HoverImageListProps) => {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const [mounted, setMounted] = useState(false)
  const [enabled, setEnabled] = useState(false)
  const [current, setCurrent] = useState<{ src: string; alt: string } | null>(null)

  const activeRef = useRef(false)
  const pointer = useRef({ x: 0, y: 0 })
  const lastX = useRef(0)
  const quick = useRef<{
    x: gsap.QuickToFunc
    y: gsap.QuickToFunc
    rotate: gsap.QuickToFunc
  } | null>(null)
  const reducedMotion = useRef(false)

  // Only enable on devices with a real hover-capable, fine pointer
  useEffect(() => {
    setMounted(true)
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)")
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => {
      setEnabled(mq.matches)
      reducedMotion.current = rm.matches
    }
    update()
    mq.addEventListener("change", update)
    rm.addEventListener("change", update)
    return () => {
      mq.removeEventListener("change", update)
      rm.removeEventListener("change", update)
    }
  }, [])

  // Set up GSAP quickTo setters once the floating element exists
  useEffect(() => {
    const el = wrapperRef.current
    if (!enabled || !el) return

    gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0.6, autoAlpha: 0, rotation: 0 })

    const duration = reducedMotion.current ? 0.01 : followDuration
    quick.current = {
      x: gsap.quickTo(el, "x", { duration, ease: "power3.out" }),
      y: gsap.quickTo(el, "y", { duration, ease: "power3.out" }),
      rotate: gsap.quickTo(el, "rotation", { duration: 0.5, ease: "power3.out" }),
    }

    const onMove = (e: MouseEvent) => {
      pointer.current = { x: e.clientX, y: e.clientY }
      if (!activeRef.current) return
      quick.current?.x(e.clientX + offset.x)
      quick.current?.y(e.clientY + offset.y)
    }

    // Tilt based on cursor velocity, easing back to 0 when the cursor stops
    const tick = () => {
      if (!activeRef.current || maxRotation === 0 || reducedMotion.current) return
      const dx = pointer.current.x - lastX.current
      lastX.current = pointer.current.x
      quick.current?.rotate(gsap.utils.clamp(-maxRotation, maxRotation, dx * 0.6))
    }

    window.addEventListener("mousemove", onMove)
    gsap.ticker.add(tick)
    return () => {
      window.removeEventListener("mousemove", onMove)
      gsap.ticker.remove(tick)
      gsap.killTweensOf(el)
      quick.current = null
    }
  }, [enabled, followDuration, maxRotation, offset.x, offset.y])

  const reveal = useCallback(() => {
    const el = wrapperRef.current
    if (!el || !activeRef.current) return
    gsap.to(el, {
      autoAlpha: 1,
      scale: 1,
      duration: reducedMotion.current ? 0.01 : 0.4,
      ease: "power3.out",
      overwrite: "auto",
    })
  }, [])

  const show = useCallback((src: string, alt: string, e: React.MouseEvent) => {
    const el = wrapperRef.current
    if (!enabled || !el || !src) return

    const wasActive = activeRef.current
    activeRef.current = true
    pointer.current = { x: e.clientX, y: e.clientY }
    lastX.current = e.clientX

    // Coming from hidden: jump to the cursor so it doesn't fly in from elsewhere
    if (!wasActive) {
      gsap.set(el, { x: e.clientX + offset.x, y: e.clientY + offset.y })
      quick.current?.x(e.clientX + offset.x)
      quick.current?.y(e.clientY + offset.y)
    }

    setCurrent({ src, alt })

    // If the same image is already loaded, the load event won't fire again
    const img = imgRef.current
    if (img && img.getAttribute("src") === src && img.complete && img.naturalWidth > 0) {
      reveal()
    }
  }, [enabled, offset.x, offset.y, reveal])

  const hide = useCallback(() => {
    const el = wrapperRef.current
    activeRef.current = false
    if (!el) return
    quick.current?.rotate(0)
    gsap.to(el, {
      autoAlpha: 0,
      scale: 0.6,
      duration: reducedMotion.current ? 0.01 : 0.3,
      ease: "power3.in",
      overwrite: "auto",
    })
  }, [])

  return (
    <HoverImageContext.Provider value={{ show, hide }}>
      <div className={className}>{children}</div>
      {mounted && enabled && createPortal(
        <div
          ref={wrapperRef}
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-50 invisible will-change-transform"
        >
          {current && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              ref={imgRef}
              src={current.src}
              alt={current.alt}
              onLoad={reveal}
              onError={hide}
              className={cn(
                "w-64 max-w-[40vw] h-auto object-cover rounded-md shadow-2xl border border-foreground/20",
                imageClassName
              )}
            />
          )}
        </div>,
        document.body
      )}
    </HoverImageContext.Provider>
  )
}

/** Attach the hover-image behaviour to any element. Must be used inside <HoverImageList>. */
export const useHoverImage = (image?: string, alt = "") => {
  const ctx = useContext(HoverImageContext)
  return {
    onMouseEnter: (e: React.MouseEvent) => {
      if (image) ctx?.show(image, alt, e)
    },
    onMouseLeave: () => ctx?.hide(),
  }
}

interface HoverImageItemProps {
  image?: string
  alt?: string
  children: React.ReactNode
  className?: string
}

export const HoverImageItem = ({ image, alt, children, className }: HoverImageItemProps) => {
  const handlers = useHoverImage(image, alt)
  return (
    <div className={className} {...handlers}>
      {children}
    </div>
  )
}

export default HoverImageList
