import { useState, useEffect, useCallback } from 'react'
import { Card } from './components/Card'
import { ProgressBar } from './components/ProgressBar'
import { dutchSounds } from './data/sounds'

function App() {
  const [shuffledSounds, setShuffledSounds] = useState(() => {
    return [...dutchSounds].sort(() => Math.random() - 0.5)
  })

  const [currentIndex, setCurrentIndex] = useState(-1)
  const [startTime, setStartTime] = useState<number | null>(null)
  const [elapsedTime, setElapsedTime] = useState(0)
  const [isFinished, setIsFinished] = useState(false)

  useEffect(() => {
    if (currentIndex >= 0 && currentIndex < shuffledSounds.length && startTime !== null && !isFinished) {
      const interval = setInterval(() => {
        setElapsedTime(Date.now() - startTime)
      }, 100)
      return () => clearInterval(interval)
    }
  }, [currentIndex, startTime, isFinished, shuffledSounds.length])

  const handleCardClick = useCallback(() => {
    if (currentIndex === -1) {
      setCurrentIndex(0)
      setStartTime(Date.now())
      setIsFinished(false)
    } else if (currentIndex < shuffledSounds.length - 1) {
      setCurrentIndex(currentIndex + 1)
    } else if (currentIndex === shuffledSounds.length - 1) {
      setIsFinished(true)
      setCurrentIndex(shuffledSounds.length)
    } else {
      setShuffledSounds([...dutchSounds].sort(() => Math.random() - 0.5))
      setCurrentIndex(-1)
      setStartTime(null)
      setElapsedTime(0)
      setIsFinished(false)
    }
  }, [currentIndex, shuffledSounds.length])

  const handleBack = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
      setIsFinished(false)
    } else if (currentIndex === 0) {
      setCurrentIndex(-1)
      setStartTime(null)
      setElapsedTime(0)
      setIsFinished(false)
    } else if (currentIndex === shuffledSounds.length) {
      setCurrentIndex(shuffledSounds.length - 1)
      setIsFinished(false)
    }
  }, [currentIndex, shuffledSounds.length])

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.code === 'Space' || event.code === 'ArrowRight') {
        event.preventDefault()
        handleCardClick()
      } else if (event.code === 'ArrowLeft') {
        event.preventDefault()
        handleBack()
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [handleCardClick, handleBack])

  const formatTime = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000)
    const minutes = Math.floor(totalSeconds / 60)
    const seconds = totalSeconds % 60
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  const isInitialCard = currentIndex === -1
  const isFinishCard = currentIndex === shuffledSounds.length

  return (
    <div 
      onClick={handleCardClick}
      className="min-h-screen w-full bg-gradient-to-br from-slate-100 via-gray-200 to-stone-200 flex flex-col items-center justify-between p-4 md:p-8 max-md:landscape:p-2 cursor-pointer"
    >
      <div className="flex-1 flex items-center justify-center w-full">
        <div className="w-full max-w-lg max-md:landscape:max-w-xl px-4">
          {isInitialCard ? (
            <Card onClick={handleCardClick} gradient="from-orange-500 to-amber-600" centered={false}>
              <h1 className="text-5xl md:text-6xl portrait:text-4xl font-bold text-white mb-4">
                Klankkaarten
              </h1>
              <p className="text-xl md:text-2xl portrait:text-lg text-white/90">
                Leer Nederlandse klanken
              </p>
            </Card>
          ) : isFinishCard ? (
            <Card onClick={handleCardClick} gradient="from-green-500 to-emerald-600" centered={false}>
              <h1 className="text-5xl md:text-6xl portrait:text-4xl font-bold text-white mb-4">
                Klaar!
              </h1>
              <p className="text-3xl md:text-4xl portrait:text-2xl text-white/90 mb-8">
                {formatTime(elapsedTime)}
              </p>
              <p className="text-xl portrait:text-lg text-white/80">
                {shuffledSounds.length} klanken voltooid
              </p>
            </Card>
          ) : (
            <Card onClick={handleCardClick} gradient="from-blue-500 to-purple-600">
              <div className="text-white text-9xl md:text-10xl portrait:text-8xl font-bold select-none">
                {shuffledSounds[currentIndex]}
              </div>
            </Card>
          )}
        </div>
      </div>

      <div className="w-full max-w-md">
        <div className="space-y-2">
          {(
            <div className="text-center text-gray-600 font-semibold text-xl">
              {formatTime(elapsedTime)}
            </div>
          )}
          <ProgressBar current={isInitialCard ? 0 : currentIndex + 1} total={shuffledSounds.length} />
        </div>
      </div>
    </div>
  )
}

export default App
