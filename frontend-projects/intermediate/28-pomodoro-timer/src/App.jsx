import { useEffect, useRef, useState } from 'react'
import './App.css'

const DEFAULT_SETTINGS = { work: 25, short: 5, long: 15 }

const MODE_LABEL = {
  work: 'Work',
  short: 'Short Break',
  long: 'Long Break',
}

function minutesToMs(minutes) {
  return minutes * 60 * 1000
}

function durationFor(mode, settings) {
  return minutesToMs(settings[mode])
}

function clampMinutes(value, fallback) {
  const number = Number(value)
  if (!Number.isFinite(number)) return fallback
  return Math.min(60, Math.max(1, Math.round(number)))
}

function formatTime(ms) {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000))
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

function App() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS)
  const [draft, setDraft] = useState(DEFAULT_SETTINGS)
  const [mode, setMode] = useState('work')
  const [remainingMs, setRemainingMs] = useState(minutesToMs(DEFAULT_SETTINGS.work))
  const [isRunning, setIsRunning] = useState(false)
  const [completedWork, setCompletedWork] = useState(0)
  const endAtRef = useRef(0)
  const audioRef = useRef(null)

  function getAudioContext() {
    if (!audioRef.current) audioRef.current = new AudioContext()
    return audioRef.current
  }

  async function unlockAudio() {
    const ctx = getAudioContext()
    if (ctx.state === 'suspended') await ctx.resume()
  }

  function playChime() {
    const ctx = getAudioContext()
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(880, now)
    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(0.18, now + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.5)
  }

  useEffect(() => {
    if (!isRunning) return undefined

    const id = setInterval(() => {
      if (!endAtRef.current) return

      const next = Math.max(0, endAtRef.current - Date.now())
      setRemainingMs(next)

      if (next === 0) {
        endAtRef.current = 0
        setIsRunning(false)
        playChime()
      }
    }, 250)

    return () => clearInterval(id)
  }, [isRunning])

  useEffect(() => {
    if (isRunning || remainingMs !== 0) return

    if (mode === 'work') {
      const nextCount = completedWork + 1
      setCompletedWork(nextCount)
      const nextMode = nextCount % 4 === 0 ? 'long' : 'short'
      setMode(nextMode)
      setRemainingMs(durationFor(nextMode, settings))
      return
    }

    setMode('work')
    setRemainingMs(durationFor('work', settings))
  }, [remainingMs, isRunning, mode, completedWork, settings])

  async function handlePrimaryClick() {
    if (isRunning) {
      setIsRunning(false)
      return
    }

    await unlockAudio()
    endAtRef.current = Date.now() + remainingMs
    setIsRunning(true)
  }

  function handleDraftChange(event) {
    const { name, value } = event.target
    setDraft((current) => ({ ...current, [name]: value }))
  }

  function handleSettingsSubmit(event) {
    event.preventDefault()
    if (isRunning) return

    const next = {
      work: clampMinutes(draft.work, settings.work),
      short: clampMinutes(draft.short, settings.short),
      long: clampMinutes(draft.long, settings.long),
    }

    const idleAtFull = remainingMs === durationFor(mode, settings)
    setSettings(next)
    setDraft(next)
    if (idleAtFull) setRemainingMs(durationFor(mode, next))
  }

  const label = formatTime(remainingMs)
  const fullDuration = durationFor(mode, settings)
  const buttonText = isRunning
    ? 'Pause'
    : remainingMs === fullDuration
      ? 'Start'
      : 'Resume'

  return (
    <main className="app">
      <p className="eyebrow">Pomodoro</p>
      <h1>Desk timer</h1>

      <p className="session" aria-live="polite">
        {MODE_LABEL[mode]}
      </p>

      <div className={`dial dial-${mode}`}>
        <p className="time" aria-label={`Time remaining ${label}`}>
          {label}
        </p>
      </div>

      <div className="controls">
        <button
          type="button"
          className="btn-primary"
          onClick={handlePrimaryClick}
        >
          {buttonText}
        </button>
      </div>

      <p className="count">Work sessions: {completedWork}</p>

      <form className="settings" onSubmit={handleSettingsSubmit}>
        <h2>Durations (minutes)</h2>
        <div className="settings-grid">
          <label>
            Work
            <input
              name="work"
              type="number"
              min="1"
              max="60"
              inputMode="numeric"
              value={draft.work}
              onChange={handleDraftChange}
              disabled={isRunning}
            />
          </label>
          <label>
            Short Break
            <input
              name="short"
              type="number"
              min="1"
              max="60"
              inputMode="numeric"
              value={draft.short}
              onChange={handleDraftChange}
              disabled={isRunning}
            />
          </label>
          <label>
            Long Break
            <input
              name="long"
              type="number"
              min="1"
              max="60"
              inputMode="numeric"
              value={draft.long}
              onChange={handleDraftChange}
              disabled={isRunning}
            />
          </label>
        </div>
        <button type="submit" className="btn-secondary" disabled={isRunning}>
          Save durations
        </button>
      </form>
    </main>
  )
}

export default App
