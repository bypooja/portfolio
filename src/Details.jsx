import React, { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  CodeXml,
  GraduationCap,
  Headphones,
  Play,
  Pause,
  SkipForward,
  LoaderCircle,
  Mail,
  RotateCcw,
  ScanFace,
  Send,
  X,
} from 'lucide-react'
import { profile, projects, tracks } from './profile'
import { play } from './audio'
import { root } from './paths'
import { sendMessage, mailLink } from './contact'

export function Socials() {
  return (
    <div className="socials">
      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        title="GitHub"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 .8a11.4 11.4 0 0 0-3.6 22.23c.57.1.77-.25.77-.55v-2.13c-3.18.69-3.85-1.35-3.85-1.35-.52-1.33-1.27-1.68-1.27-1.68-1.04-.71.08-.7.08-.7 1.15.09 1.75 1.18 1.75 1.18 1.02 1.75 2.67 1.25 3.32.95.1-.74.4-1.25.73-1.54-2.54-.29-5.21-1.27-5.21-5.64 0-1.25.44-2.26 1.17-3.06-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.14 1.17a10.9 10.9 0 0 1 5.72 0c2.18-1.48 3.14-1.17 3.14-1.17.62 1.57.23 2.73.11 3.02a4.38 4.38 0 0 1 1.17 3.06c0 4.38-2.67 5.35-5.22 5.63.41.36.78 1.05.78 2.12v3.16c0 .3.2.66.78.55A11.4 11.4 0 0 0 12 .8Z" />
        </svg>
      </a>
      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        title="LinkedIn"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path
            d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2ZM5 9v10h3V9Zm1.5-5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 1 0 0-3.6ZM10 9v10h3v-5.1c0-1.36.45-2.36 1.85-2.36 1.4 0 1.55 1.18 1.55 2.45V19h3v-5.7c0-2.75-.58-4.55-3.58-4.55-1.35 0-2.3.74-2.9 1.54V9Z"
            fillRule="evenodd"
          />
        </svg>
      </a>
      <a href={'mailto:' + profile.email} title={profile.email} aria-label="Email Pooja">
        <Mail />
      </a>
    </div>
  )
}

function Window({ children, title, close, className = '' }) {
  const dialog = useRef()
  useEffect(() => {
    const el = dialog.current
    el.showModal()
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    play([587, 740])
    return () => {
      document.body.style.overflow = oldOverflow
      if (el.open) el.close()
    }
  }, [])
  return (
    <dialog
      className={className}
      ref={dialog}
      onCancel={close}
      aria-labelledby="window-title"
      onClick={(e) => {
        if (e.target === dialog.current) close()
      }}
    >
      <div className="window">
        <div className="titlebar">
          <span>
            <img src={root + 'heart.svg'} alt="" />
            {title}
          </span>
          <button className="icon-button" onClick={close} aria-label="Close">
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}

function Scan() {
  const [status, setStatus] = useState('scanning')
  useEffect(() => {
    if (status !== 'scanning') return
    const id = setTimeout(() => {
      setStatus('done')
      play([523, 659, 784])
    }, 2000)
    return () => clearTimeout(id)
  }, [status])
  return (
    <div className={'scanner ' + status}>
      <div className="sample-face">
        <ScanFace strokeWidth={1.1} />
        <i />
      </div>
      <strong aria-live="polite">{status === 'done' ? 'Attendance marked!' : 'Scanning face…'}</strong>
      <small>Simulation only · Camera off</small>
      {status === 'done' && (
        <button className="pill" onClick={() => setStatus('scanning')}>
          <RotateCcw />
          Scan again
        </button>
      )}
    </div>
  )
}

export function Case({ index, close, fast }) {
  const p = projects[index]
  const [demo, setDemo] = useState(false)
  return (
    <Window title={p.id + '.exe'} close={close} className="case">
      <div className={'case-layout' + (fast && !demo ? ' plain' : '')}>
        {demo ? (
          <Scan />
        ) : (
          !fast && (
            <div className="case-device">
              <img src={root + 'art/project-' + index + '.webp'} alt="" />
            </div>
          )
        )}
        <div className="case-content">
          <div className="kicker">{p.category}</div>
          <h2 id="window-title">{p.title}</h2>
          <h3>Problem</h3>
          <p>{p.problem}</p>
          <h3>What I built</h3>
          <p>{p.build}</p>
          <div className="tags" aria-label="Tech stack">
            {p.stack.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <div className="metric">
            <Check />
            {p.metric}
          </div>
          <div className="case-actions">
            <a
              className="pill dark"
              href={p.live || profile.github + '/' + p.repo}
              target="_blank"
              rel="noopener noreferrer"
            >
              {p.live ? 'Visit live site' : 'View on GitHub'}
              <ArrowUpRight />
            </a>
            {p.live && p.repo && (
              <a
                className="pill"
                href={profile.github + '/' + p.repo}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
                <ArrowUpRight />
              </a>
            )}
            {p.id === 'attendance' && (
              <button
                className="pill"
                onClick={(e) => {
                  e.currentTarget.closest('dialog').scrollTop = 0
                  setDemo(!demo)
                }}
              >
                <ScanFace />
                {demo ? 'Exit demo' : 'Try it'}
              </button>
            )}
          </div>
        </div>
      </div>
    </Window>
  )
}

export function Secret({ close }) {
  return (
    <Window title="secret.txt" className="secret" close={close}>
      <div className="secret-body">
        <span aria-hidden="true"> /ᐠ｡ꞈ｡ᐟ\</span>
        <h2 id="window-title">You found my lab assistant!</h2>
        <p>
          Hi, it’s Pooja. I love giving software a little personality. That’s why there’s a flower
          growing out of a circuit board and a cat in charge of this lab.
        </p>
        <p>
          My coding soundtrack is usually AUR or a soft Hindi tune. And yes, the power button on the
          monitor really does reboot it.
        </p>
        <div className="keycode">↑ ↑ ↓ ↓ ← → ← → B A</div>
      </div>
    </Window>
  )
}

export function Bio() {
  return (
    <p>
      I'm Pooja, a full stack developer and Data Analytics & AI student in Jaipur. I build tools for
      patients and the teams behind their care, from a memory game for seniors to the portals doctors use
      at Skin Decor.
    </p>
  )
}

function Music() {
  const audio = useRef(null)
  const [index, setIndex] = useState(0)
  const [status, setStatus] = useState('idle')
  const [progress, setProgress] = useState(0)
  const song = tracks[index]
  const playing = status === 'playing'
  const loading = status === 'loading'
  const action = playing || loading ? 'Pause' : 'Play'
  const playingNow = useRef(0)
  useEffect(() => {
    const player = audio.current
    player.volume = 0.5
    const visible = new IntersectionObserver((entries) => {
      if (entries.some((e) => !e.isIntersecting)) player.pause()
    })
    visible.observe(player.parentElement)
    const pause = () => player.pause()
    window.addEventListener('pagehide', pause)
    return () => {
      visible.disconnect()
      window.removeEventListener('pagehide', pause)
      player.pause()
    }
  }, [])
  async function start(track) {
    const player = audio.current
    const token = ++playingNow.current
    const fresh = player.dataset.id !== track.id || player.error
    if (fresh) {
      player.dataset.id = track.id
      player.src = track.preview
    }
    setStatus('loading')
    try {
      await player.play()
    } catch (error) {
      if (error.name === 'AbortError' || token !== playingNow.current) return
      setStatus('failed')
    }
  }
  function next() {
    const nextIndex = (index + 1) % tracks.length
    const resume = playing || loading
    const player = audio.current
    playingNow.current++
    player.pause()
    player.removeAttribute('src')
    delete player.dataset.id
    player.load()
    setIndex(nextIndex)
    setStatus('idle')
    setProgress(0)
    if (resume) start(tracks[nextIndex])
  }
  return (
    <div className={'listening ' + status}>
      <Headphones />
      <span>Listening</span>
      <div className="track">
        <audio
          ref={audio}
          preload="none"
          onPlaying={() => setStatus('playing')}
          onPause={() => {
            if (audio.current?.paused) setStatus('idle')
          }}
          onEnded={() => {
            setStatus('idle')
            setProgress(0)
          }}
          onTimeUpdate={(e) => {
            const a = e.currentTarget
            setProgress(a.duration && !a.ended ? a.currentTime / a.duration : 0)
          }}
        />
        <div className="record" aria-hidden="true">
          <img src={root + 'heart.svg'} alt="" />
        </div>
        <div className="song" aria-live="polite">
          <strong>{song.title}</strong>
          <small>{song.artist}</small>
        </div>
        <button
          className="play-preview"
          aria-label={action + ' preview of ' + song.title + ' by ' + song.artist}
          title={action + ' preview'}
          onClick={() => {
            if (playing || loading) {
              playingNow.current++
              audio.current.pause()
              setStatus('idle')
            } else start(song)
          }}
        >
          {loading ? <LoaderCircle /> : playing ? <Pause /> : <Play />}
        </button>
        <button className="next-song" title="Next track" aria-label="Next track" onClick={next}>
          <SkipForward />
        </button>
      </div>
      <div className="playback-line">
        <div style={{ width: progress * 100 + '%' }} />
      </div>
      <div className="credit">
        <small role="status">
          {status === 'failed' ? 'Preview unavailable.' : 'Preview provided courtesy of iTunes'}
        </small>
        <a href={song.link} target="_blank" rel="noopener noreferrer">
          Apple Music <ArrowUpRight />
        </a>
      </div>
    </div>
  )
}

export function Currently() {
  return (
    <div className="currently">
      <h3>
        <i />
        Currently
      </h3>
      <div>
        <CodeXml />
        <span>Building</span>
        <strong>{profile.currently.building}</strong>
      </div>
      <div>
        <GraduationCap />
        <span>Learning</span>
        <strong>{profile.currently.learning}</strong>
      </div>
      <Music />
    </div>
  )
}

export function Contact({ fast = false }) {
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const [fallback, setFallback] = useState('')
  const [slow, setSlow] = useState(false)
  const busy = useRef(false)
  const sending = status === 'sending'
  useEffect(() => {
    if (!sending) return
    const timer = setTimeout(() => setSlow(true), 8000)
    return () => clearTimeout(timer)
  }, [sending])

  async function submit(e) {
    e.preventDefault()
    if (busy.current) return
    const fields = Object.fromEntries(new FormData(e.currentTarget))
    const name = fields.name.trim()
    const email = fields.email.trim()
    const message = fields.message.trim()
    if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter your name, a valid email and a message.')
      setFallback('')
      return
    }
    if (fields._honey) return
    setSlow(false)
    setStatus('sending')
    setError('')
    setFallback('')
    busy.current = true
    try {
      const result = await sendMessage({ name, email, message })
      if (result === 'accepted') {
        setStatus('sent')
        play([523, 659, 784, 1046])
        return
      }
      setError(
        result === 'activation'
          ? 'Email delivery is awaiting activation. You can email me directly.'
          : 'Delivery couldn’t be confirmed. Your message is still here.',
      )
    } catch (err) {
      setError(
        err?.name === 'TimeoutError'
          ? 'The confirmation timed out. Your message may already be on its way.'
          : 'Delivery couldn’t be confirmed. Your message is still here.',
      )
    } finally {
      busy.current = false
    }
    setFallback(mailLink({ name, email, message }))
    setStatus('idle')
  }
  return (
    <div className={'contact-layout ' + status}>
      <div className="contact-intro">
        {!fast && <div className="kicker">Contact portal</div>}
        <h2>
          Let’s talk<span>.</span>
        </h2>
        <p>Have a project in mind or a role I might fit?</p>
        <a className="email" href={'mailto:' + profile.email}>
          {profile.email}
        </a>
        <Socials />
      </div>
      <div className="portal">
        {!fast && (
          <div className="rings" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
        )}
        {status === 'sent' ? (
          <div className="confirmation" role="status">
            <span>
              <Check />
            </span>
            <h3>Message teleported!</h3>
            <p>Thanks for getting in touch!</p>
            <button className="pill" onClick={() => setStatus('idle')}>
              Send another message
            </button>
          </div>
        ) : (
          <form
            onSubmit={submit}
            aria-busy={sending}
            method="post"
            onChange={() => {
              setError('')
              setFallback('')
            }}
          >
            <input
              name="_honey"
              type="text"
              aria-hidden="true"
              tabIndex={-1}
              autoComplete="off"
              hidden
            />

            <label>
              Name
              <input
                name="name"
                readOnly={sending}
                autoComplete="name"
                placeholder="Your name"
                required
                maxLength={100}
                pattern=".*\S.*"
              />
            </label>
            <label>
              Email
              <input
                name="email"
                readOnly={sending}
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                maxLength={254}
              />
            </label>
            <label>
              Message
              <textarea
                name="message"
                readOnly={sending}
                placeholder="Tell me about your idea…"
                required
                maxLength={2500}
                rows={3}
              />
            </label>
            {error && (
              <p className="error" role="alert">
                {error}
                {fallback && (
                  <>
                    {' '}
                    <a href={fallback}>Open email draft</a>
                  </>
                )}
              </p>
            )}
            <button disabled={sending} className="pill dark" aria-live="polite">
              {sending ? (slow ? 'Waiting for confirmation…' : 'Sending…') : 'Send message'}
              {sending ? <LoaderCircle /> : <Send />}
            </button>
            <small className="form-privacy">
              Sent via{' '}
              <a href="https://formsubmit.co/help" target="_blank" rel="noopener noreferrer">
                FormSubmit
              </a>{' '}
              · Retained for 30 days
            </small>
          </form>
        )}
      </div>
    </div>
  )
}
