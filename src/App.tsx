import { useState } from "react"

const CLICK_MS = 1000

const formatCountdownValues = (min: number, sec: number) => {
  const formattedMin = min.toString().padStart(2, "0")
  const formattedSec = sec.toString().padStart(2, "0")

  return `${formattedMin}:${formattedSec}`
}

function App() {
  const [min, setMin] = useState(0)
  const [sec, setSec] = useState(0)
  const [countDownID, setCountDownID] = useState<number | null>(null)

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value) || 0
    if (value < 0) return //corner case: prevent negative values

    setMin(value)
  }

  const handleSecChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value) || 0
    if (value < parseInt(e.target.min) || value > parseInt(e.target.max)) return

    setSec(value)
  }

  const handleTimeout = ({ min, sec }: { min: number; sec: number }) => {
    if (min === 0 && sec === 0) {
      clearTimeout(countDownID!)
      setCountDownID(null)
      return
    }

    if (sec === 0) {
      min -= 1
      sec = 59
    } else {
      sec -= 1
    }

    const timeoutId = setTimeout(handleTimeout, CLICK_MS, { min, sec })

    setMin(min)
    setSec(sec)
    setCountDownID(timeoutId)
  }

  const handleStartTimer = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()

    const intervalID = setTimeout(handleTimeout, CLICK_MS, { min, sec })

    setCountDownID(intervalID)
  }

  const handleReset = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()

    clearInterval(countDownID!)
    setCountDownID(null)
    setMin(0)
    setSec(0)
  }

  return (
    <section id="center">
      <h1>Timer</h1>

      <p className="timer-count">{formatCountdownValues(min, sec)}</p>

      <form className="timer-form">
        <input
          type="number"
          name="min"
          value={min}
          onChange={handleMinChange}
        />
        <input
          type="number"
          name="sec"
          value={sec}
          min={0}
          max={59}
          onChange={handleSecChange}
        />

        <div className="timer-form__controls">
          <button type="button" onClick={handleStartTimer}>
            Start
          </button>
          <button type="button">Pause/Resume</button>
          <button type="button" onClick={handleReset}>
            Reset
          </button>
        </div>
      </form>
    </section>
  )
}

export default App
