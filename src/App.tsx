import { useState, useEffect, useCallback } from "react"
import { AnimatePresence } from "framer-motion"
import {
  TitleSlide,
  MemeSlide,
  QuoteSlide,
  ArchitectureSlide,
  CodeSlide,
  ThankYouSlide,
} from "./slides"

const slides = [
  TitleSlide,
  MemeSlide,
  QuoteSlide,
  ArchitectureSlide,
  CodeSlide,
  ThankYouSlide,
]

function App() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }, [])

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }
    document.addEventListener("fullscreenchange", handleFullscreenChange)
    return () =>
      document.removeEventListener("fullscreenchange", handleFullscreenChange)
  }, [])

  const goToSlide = useCallback((index: number) => {
    if (index >= 0 && index < slides.length) {
      setCurrentSlide(index)
    }
  }, [])

  const nextSlide = useCallback(() => {
    goToSlide(Math.min(currentSlide + 1, slides.length - 1))
  }, [currentSlide, goToSlide])

  const prevSlide = useCallback(() => {
    goToSlide(Math.max(currentSlide - 1, 0))
  }, [currentSlide, goToSlide])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowRight":
        case " ":
        case "Enter":
          e.preventDefault()
          nextSlide()
          break
        case "ArrowLeft":
        case "Backspace":
          e.preventDefault()
          prevSlide()
          break
        case "Home":
          e.preventDefault()
          goToSlide(0)
          break
        case "End":
          e.preventDefault()
          goToSlide(slides.length - 1)
          break
        case "f":
        case "F":
          e.preventDefault()
          toggleFullscreen()
          break
        case "Escape":
          // Escape is handled by browser for fullscreen exit
          break
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [nextSlide, prevSlide, goToSlide, toggleFullscreen])

  const CurrentSlideComponent = slides[currentSlide]

  return (
    <div className="relative h-screen w-screen bg-background-100">
      {/* Slide content */}
      <div className="h-full w-full p-4 md:p-8">
        <AnimatePresence mode="wait">
          <CurrentSlideComponent key={currentSlide} />
        </AnimatePresence>
      </div>

      {/* Navigation dots */}
      <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`size-2.5 rounded-full transition-all duration-200 ${
              index === currentSlide
                ? "scale-125 bg-accent-100"
                : "bg-border-100 hover:bg-accent-200"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Slide counter and fullscreen button */}
      <div className="absolute bottom-4 right-4 z-20 flex items-center gap-3">
        <span className="font-mono text-sm text-foreground-200">
          {currentSlide + 1} / {slides.length}
        </span>
        <button
          onClick={toggleFullscreen}
          className="flex items-center justify-center size-8 rounded border border-border-100 bg-background-200 text-foreground-200 hover:bg-background-100 hover:text-accent-100 transition-colors"
          aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          title="Toggle fullscreen (F)"
        >
          {isFullscreen ? (
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
            </svg>
          ) : (
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
            </svg>
          )}
        </button>
      </div>

      {/* Navigation hints */}
      <div className="absolute bottom-4 left-4 z-20 hidden font-mono text-xs text-foreground-200/50 md:block">
        Use arrow keys or click to navigate
      </div>

      {/* Click areas for navigation */}
      <button
        onClick={prevSlide}
        className="absolute left-0 top-0 z-10 h-full w-1/4 cursor-w-resize opacity-0"
        aria-label="Previous slide"
        disabled={currentSlide === 0}
      />
      <button
        onClick={nextSlide}
        className="absolute right-0 top-0 z-10 h-full w-1/4 cursor-e-resize opacity-0"
        aria-label="Next slide"
        disabled={currentSlide === slides.length - 1}
      />
    </div>
  )
}

export default App
