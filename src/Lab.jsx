import React, { useEffect, useState, useRef } from 'react'
import { ArrowDown, ArrowUpRight, ChevronsDown, ChevronsRight, Mouse, ChevronDown } from 'lucide-react'
import { roles, projects, skills, experience } from './profile'
import { Bio, Currently, Socials, Contact } from './Details'
import { play } from './audio'
import './lab.css'

const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const mobile = matchMedia('(max-width: 760px), (pointer: coarse)')

function Boot({ done }) {
  const [percent, setPercent] = useState(0)
  useEffect(() => {
    const start = performance.now()
    const timer = setInterval(() => {
      const elapsed = performance.now() - start
      setPercent(Math.min(100, Math.floor(elapsed / 10)))
      if (elapsed >= 1250) {
        clearInterval(timer)
        done()
      }
    }, 90)
    return () => clearInterval(timer)
  }, [])
  return (
    <div className="boot">
      <div>
        <span>&gt;</span> loading pooja.exe... {percent}%
      </div>
      <div className="loadbar">
        <i style={{ width: percent + '%' }} />
      </div>
      <button onClick={done}>
        Skip intro <ChevronsRight />
      </button>
    </div>
  )
}

function Welcome({ active }) {
  const [idx, setIdx] = useState(0)
  useEffect(() => {
    if (!active || reduced.matches) return
    const id = setInterval(() => setIdx((i) => (i + 1) % roles.length), 4200)
    return () => clearInterval(id)
  }, [active])
  return (
    <div className="hello">
      <div className="availability">
        <i />
        Available for work
      </div>
      <h1>
        Hi, I'm <span>Pooja</span>
        <img className="pixel-heart" src="./heart.svg" width="17" height="15" alt="" />
      </h1>
      <div className="role">
        <span>&gt;</span> <b key={idx}>{roles[idx]}</b>
        <i />
      </div>
      <a className="explore" href="#projects">
        View projects <ArrowDown />
      </a>
      <i className="pixel p1" />
      <i className="pixel p2" />
      <i className="pixel p3" />
      <i className="pixel p4" />
    </div>
  )
}

function Charm({ index, name }) {
  return (
    <img className={'charm ' + name} alt="" src={'./art/charm-' + index + '.webp'} draggable="false" />
  )
}

function Hero({ open, active }) {
  const [boot, setBoot] = useState(() => {
    if (reduced.matches || (location.hash && location.hash !== '#home')) return false
    try {
      return !sessionStorage.getItem('booted')
    } catch {
      return true
    }
  })
  function done() {
    setBoot(false)
    play([587, 784, 988])
    try {
      sessionStorage.setItem('booted', 'true')
    } catch {}
  }
  return (
    <>
      <div className="desk">
        <div className="art" id="computer">
          <picture>
            <source
              media="(max-width: 680px) and (orientation: portrait)"
              srcSet="./art/lab-portrait.webp"
            />
            <source media="(max-width: 1000px)" srcSet="./art/lab-small.webp" />
            <img
              src="./art/lab.webp"
              alt="A pink retro computer with chrome flowers and a robot kitten in headphones"
              draggable="false"
              fetchPriority="high"
            />
          </picture>
          <div className="screen">{boot ? <Boot done={done} /> : <Welcome active={active} />}</div>
          <button
            className="cat"
            aria-label="Click me! Pet the robot kitten"
            onClick={() => open('secret')}
          >
            <span>
              click me!
              <svg viewBox="0 0 67 58" fill="none" aria-hidden="true">
                <path
                  d="M57 4C55 20 34 20 27 14C19 7 29 3 34 12C41 25 25 42 8 48M11 35L6 49L20 52"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
          <button
            className="power"
            aria-label="Reboot monitor"
            title="Reboot monitor"
            onClick={() => setBoot(true)}
          />
        </div>
        <Charm index={0} name="chrome-left" />
        <Charm index={2} name="rose-left" />
        <Charm index={0} name="chrome-right" />
        <Charm index={1} name="candy" />
        <Charm index={0} name="tiny-star" />
      </div>
    </>
  )
}

// Native lazy loading alone fetches even the distant rooms in a perspective scene.
function LabObject({ src, className }) {
  const img = useRef(null)
  useEffect(() => {
    const node = img.current
    if (!('IntersectionObserver' in window)) {
      node.src = src
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          node.src = src
          observer.disconnect()
        }
      },
      { rootMargin: '-64px 0px' },
    )
    observer.observe(node.closest('section'))
    return () => observer.disconnect()
  }, [src])
  return <img ref={img} className={className} alt="" width="460" height="460" />
}

function Projects({ open }) {
  return (
    <div className="project-room">
      <div className="kicker">Selected work</div>
      <h2>
        Project lab<span>.</span>
      </h2>
      <div className="devices">
        {projects.map((p, i) => (
          <button
            key={p.id}
            className={'device ' + p.id}
            onClick={() => open(i)}
            aria-label={'Open ' + p.title}
          >
            <span className="device-art">
              <LabObject src={'./art/project-' + i + '.webp'} />
              {p.id === 'attendance' && <i className="laser" />}
            </span>
            <strong>
              {p.title} <ArrowUpRight />
            </strong>
          </button>
        ))}
      </div>
    </div>
  )
}

function Playground() {
  const [category, setCategory] = useState(0)
  const [pinned, setPinned] = useState(null)
  const [hover, setHover] = useState(null)
  const group = skills[category]
  const selected = hover ?? pinned
  function changeCategory(i) {
    setCategory(i)
    setPinned(null)
    setHover(null)
  }
  return (
    <div className="playground">
      <div className="kicker">My stack</div>
      <h2>
        Tech playground<span>.</span>
      </h2>
      <div className="categories" role="group" aria-label="Skill category">
        {skills.map((group, i) => (
          <button key={group.name} aria-pressed={category === i} onClick={() => changeCategory(i)}>
            {group.name}
          </button>
        ))}
      </div>
      <div key={group.name} className="shelf" role="group" aria-label={group.name + ' tools'}>
        {group.tools.map(([name, icon], i) => (
          <button
            key={name}
            aria-pressed={pinned === i}
            aria-describedby={selected === i ? 'tool-info' : undefined}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setHover(i)
            }}
            onPointerLeave={() => setHover(null)}
            onFocus={(e) => {
              if (e.target.matches(':focus-visible')) setHover(i)
            }}
            onBlur={() => setHover(null)}
            onClick={() => {
              setHover(null)
              setPinned(pinned === i ? null : i)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                setPinned(null)
                setHover(null)
              }
            }}
          >
            <span className="keycap">
              <img src={'./icons/' + icon + '.svg'} alt="" loading="lazy" width="84" height="84" />
            </span>
            <strong>{name}</strong>
          </button>
        ))}
      </div>
      <div className="skill-description" aria-live="polite">
        <p id="tool-info">
          {selected === null ? 'Pick a key to see how I use it.' : group.tools[selected][2]}
        </p>
      </div>
      <ul className="related-skills" aria-label={'More ' + group.name + ' skills'}>
        {group.more.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </div>
  )
}

function Experience() {
  const [expanded, setExpanded] = useState(0)
  return (
    <div className="history">
      <div className="history-intro">
        <LabObject className="briefcase" src="./art/briefcase.webp" />
        <h2>
          Experience<span>.</span>
        </h2>
      </div>
      <div className="work-log">
        <div className="titlebar" aria-hidden="true">
          <span>
            <img src="./heart.svg" alt="" />
            work.log
          </span>
          <b>•••</b>
        </div>
        {experience.map((job, i) => (
          <article key={job.company}>
            <h3>
              <button
                onClick={() => setExpanded(expanded === i ? null : i)}
                aria-expanded={expanded === i}
                aria-controls={'job-' + i}
              >
                <span>
                  <strong>{job.role}</strong>
                  <small>{job.company}</small>
                </span>
                <span className="dates">{job.dates}</span>
                <ChevronDown />
              </button>
            </h3>
            <p id={'job-' + i} hidden={expanded !== i}>
              {job.detail}
            </p>
          </article>
        ))}
      </div>
    </div>
  )
}

function About() {
  return (
    <div className="about-layout">
      <div className="about-intro">
        <LabObject className="folder" src="./art/project-6.webp" />
        <div className="kicker">About me</div>
        <h2>
          Behind the lab<span>.</span>
        </h2>
        <Bio />
        <Socials />
      </div>
      <Currently />
    </div>
  )
}

function Progress({ sections, active }) {
  const bloom = useRef()
  useEffect(() => {
    if (mobile.matches || reduced.matches) return
    let stop
    let closed = false
    const timer = setTimeout(async () => {
      try {
        const { createBloom } = await import('./Bloom')
        if (!closed) stop = createBloom(bloom.current)
      } catch {
        /* The CSS flower tracks scroll if WebGL isn't available. */
      }
    }, 1600)
    return () => {
      clearTimeout(timer)
      closed = true
      stop?.()
    }
  }, [])
  return (
    <aside className="circuit" aria-label="Scene progress">
      <div className="bud" aria-hidden="true" ref={bloom}>
        <span>
          {[0, 1, 2, 3, 4].map((i) => (
            <i key={i} style={{ '--angle': i * 72 + 'deg' }} />
          ))}
        </span>
      </div>
      <svg viewBox="0 0 44 232" fill="none" strokeWidth="1.25" aria-hidden="true">
        <path d="M22 0V218M13 0V16L4 25V48M30 197V179L40 169V150" />
        <circle cx="4" cy="50" r="2" />
        <circle cx="40" cy="148" r="2" />
        <circle cx="30" cy="199" r="2" />
      </svg>
      {sections.map((s, i) => (
        <a
          key={s}
          href={'#' + s.toLowerCase()}
          aria-label={s}
          aria-current={i === active ? 'location' : undefined}
        >
          <span>{s}</span>
        </a>
      ))}
    </aside>
  )
}

function useSceneFlight(open) {
  useEffect(() => {
    const computer = document.querySelector('#computer')
    const rooms = [...document.querySelectorAll('.room')]
    const flower = document.querySelector('.bud')
    const target = document.getElementById(location.hash.substring(1))
    if (target?.matches('section')) {
      target.scrollIntoView({ behavior: 'instant' })
      const initialY = scrollY
      document.fonts.ready.then(() => {
        if (scrollY === initialY && location.hash === '#' + target.id)
          target.scrollIntoView({ behavior: 'instant' })
      })
    }
    let animation = 0
    function update() {
      animation = 0
      const simple = mobile.matches || reduced.matches || innerHeight < 600
      const positions = simple ? [] : rooms.map((r) => r.parentElement.getBoundingClientRect())
      if (innerWidth > 1050) {
        const progress = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)
        flower.style.setProperty('--bloom', Math.max(0, Math.min(1, progress)))
      }
      for (const [i, room] of rooms.entries()) {
        if (simple) {
          if (room.style.transform) room.style.transform = room.style.opacity = ''
          continue
        }
        const { top, height } = positions[i]
        const offset = Math.max(-1, Math.min(1, top / Math.max(height, innerHeight)))
        const turn = i % 2 === 0 ? 1 : -1
        room.style.transform = `translate3d(${offset * turn * 7}%,${-offset * 8}%,${-offset * 340}px) rotateY(${offset * turn * 10}deg)`
        room.style.opacity = Math.min(1, Math.max(0, (1 - Math.abs(offset)) * 2.2))
      }
    }
    function schedule() {
      if (!animation) animation = requestAnimationFrame(update)
    }
    update()
    let last = 0
    function move(e) {
      if (mobile.matches || reduced.matches || document.querySelector('dialog[open]')) return
      if (scrollY < innerHeight) {
        const x = e.clientX / innerWidth - 0.5
        const y = e.clientY / innerHeight - 0.5
        computer.style.transform = `rotateY(${x * 6}deg) rotateX(${y * -5}deg)`
      }
      if (e.timeStamp - last < 62 || e.pointerType === 'touch') return
      last = e.timeStamp
      const star = document.createElement('i')
      star.className = 'trail'
      star.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--drift:${Math.random() * 34 - 17}px`
      star.setAttribute('aria-hidden', 'true')
      document.body.append(star)
      setTimeout(() => star.remove(), 730)
    }
    const code =
      'ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a'.split(' ')
    let step = 0
    function key(e) {
      if (e.target.closest('input,textarea,dialog') || e.ctrlKey || e.metaKey || e.altKey) return
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key
      step = code[step] === k ? step + 1 : Number(k === code[0])
      if (step === code.length) {
        open('secret')
        step = 0
      }
    }
    function reset() {
      computer.style.transform = ''
    }
    document.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', reset)
    document.addEventListener('keydown', key)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    reduced.addEventListener('change', schedule)
    return () => {
      document.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', reset)
      document.removeEventListener('keydown', key)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      reduced.removeEventListener('change', schedule)
      cancelAnimationFrame(animation)
    }
  }, [open])
}

export default function Lab({ active, open, sections }) {
  useSceneFlight(open)
  const contents = [
    <Hero active={!active} open={open} />,
    <Projects open={open} />,
    <Playground />,
    <Experience />,
    <About />,
    <Contact />,
  ]
  return (
    <>
      <div className="backdrop" aria-hidden="true">
        <div className="wall" />
        <div className="floor" />
        <div className="glints" />
      </div>
      <Progress active={active} sections={sections} />
      <main className="lab">
        {sections.map((section, i) => (
          <section
            key={section}
            id={section.toLowerCase()}
            className={i === active ? 'scene in-view' : 'scene'}
            aria-label={section}
          >
            <div className="room">{contents[i]}</div>
            {!i && (
              <a href="#projects" className="scroll-hint">
                <Mouse />
                Scroll to explore
                <ChevronsDown />
              </a>
            )}
          </section>
        ))}
      </main>
    </>
  )
}
