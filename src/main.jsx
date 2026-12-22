import React, { useState, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight, AudioLines, Download, Menu, Moon, Orbit, Sun, X, Zap } from 'lucide-react'
import { toggleAudio, play } from './audio'
import { roles, projects, skills, experience } from './profile'
import { Contact, Case, Secret, Currently, Bio } from './Details'
import './main.css'

import { fast, root } from './paths'
const sections = ['Home', 'Projects', 'Playground', 'Experience', 'About', 'Contact']
const Lab = fast ? null : React.lazy(() => import('./Lab'))

function Header({ active }) {
  const [menu, setMenu] = useState(false)
  const toggle = useRef()
  useEffect(() => {
    if (!menu) return
    const close = (e) => {
      if (e.key === 'Escape') {
        setMenu(false)
        toggle.current.focus()
      }
      if (e.type === 'pointerdown' && !e.target.closest('header')) setMenu(false)
    }
    document.addEventListener('keydown', close)
    document.addEventListener('pointerdown', close)
    return () => {
      document.removeEventListener('keydown', close)
      document.removeEventListener('pointerdown', close)
    }
  }, [menu])
  return (
    <header
      onClick={(e) => {
        if (e.target.closest('a')) setMenu(false)
      }}
    >
      <a className="brand" href="#home" aria-label="Pooja.exe home">
        <img src={root + 'heart.svg'} width="17" height="15" alt="" />
        pooja.exe
      </a>
      <nav id="main-nav" className={menu ? 'open' : ''} aria-label="Main navigation">
        {sections.map((section, i) => (
          <a
            key={section}
            href={'#' + section.toLowerCase()}
            aria-current={active === i ? 'location' : undefined}
          >
            {section}
          </a>
        ))}
      </nav>
      <div className="actions">
        <a
          className="pill resume"
          href={root + 'Pooja-Resume.pdf'}
          download
          aria-label="Download resume"
        >
          <Download />
          <span>Download resume</span>
        </a>
        <a className="pill dark" href="#contact">
          Hire me <ArrowUpRight />
        </a>
        <button
          className="menu"
          ref={toggle}
          onClick={() => setMenu(!menu)}
          aria-controls="main-nav"
          aria-label={menu ? 'Close menu' : 'Open menu'}
          aria-expanded={menu}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}

function Controls() {
  const [sound, setSound] = useState(false)
  const [night, setNight] = useState(document.documentElement.dataset.theme === 'night')
  function flip() {
    const theme = night ? 'day' : 'night'
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]').content = night ? '#fff1f6' : '#201126'
    try {
      localStorage.setItem('lab-theme', theme)
    } catch {}
    setNight(!night)
  }
  const label = night ? 'Switch to day lab' : 'Switch to night lab'
  return (
    <div className="dock" role="region" aria-label="Viewing options">
      <div className="settings">
        {!fast && (
          <button
            className="pill sound"
            aria-label={sound ? 'Sound on' : 'Sound off'}
            aria-pressed={sound}
            title="Lab sound effects"
            onClick={() => setSound(toggleAudio())}
          >
            <AudioLines />
            <span>Sound {sound ? 'on' : 'off'}</span>
          </button>
        )}
        <button className="pill theme" title={label} aria-label={label} onClick={flip}>
          {night ? <Moon /> : <Sun />}
        </button>
      </div>
      <a
        href={fast ? root : './fast/'}
        className="pill switch"
        title={fast ? 'Back to the interactive lab' : 'Skip the 3D and show the fast version'}
      >
        {fast ? <Orbit /> : <Zap />}
        {fast ? 'Enter 3D lab' : 'Fast version'}
        <ArrowUpRight />
      </a>
    </div>
  )
}

function Quick({ open }) {
  return (
    <main className="quick">
      <section id="home">
        <p className="availability">
          <i /> Available for work
        </p>
        <h1>Pooja</h1>
        <h2>{roles[0]}</h2>
        <p>
          Full stack development, AI and computer vision. I work with Python and JavaScript to build
          tools for healthcare, education and the web.
        </p>
      </section>
      <section id="projects">
        <h2>Selected projects</h2>
        {projects.map((p, i) => (
          <button className="quick-row" key={p.id} onClick={() => open(i)}>
            <span>
              <strong>{p.title}</strong>
              <small>{p.category}</small>
            </span>
            <span>{p.stack.join(' · ')}</span>
            <ArrowUpRight />
          </button>
        ))}
      </section>
      <section id="playground">
        <h2>Technical skills</h2>
        <dl className="quick-skills">
          {skills.map((category) => (
            <div key={category.name}>
              <dt>{category.name}</dt>
              <dd>{[...category.tools.map(([name]) => name), ...category.more].join(', ')}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section id="experience">
        <h2>Experience</h2>
        {experience.map((job) => (
          <article key={job.company}>
            <h3>{job.role}</h3>
            <div>
              <strong>{job.company}</strong>
              <span>{job.dates}</span>
            </div>
            <p>{job.detail}</p>
          </article>
        ))}
      </section>
      <section id="about">
        <h2>About me</h2>
        <Bio />
        <h3>B.Sc. (Hons.) Data Analytics & AI</h3>
        <p>IIS (Deemed to be University), Jaipur · 2024–2027 · CGPA 9.48</p>
        <p>Second place at IIIM Hackathon 3.0 for an accessible text scaling tool.</p>
        <Currently />
      </section>
      <section id="contact">
        <Contact fast />
      </section>
    </main>
  )
}

function App() {
  const [active, setActive] = useState(0)
  const [modal, open] = useState(null)
  useEffect(() => {
    const onClick = (e) => {
      if (e.target.closest('button,a')) play()
    }
    const setSection = () => {
      let index = 0
      const rooms = document.querySelectorAll('main > section')
      rooms.forEach((el, i) => {
        if (el.getBoundingClientRect().top <= innerHeight * (fast ? 0.27 : 0.5)) index = i
      })
      if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2 && rooms.length)
        index = rooms.length - 1
      setActive(index)
      document.documentElement.classList.toggle('scrolled', scrollY > 60)
    }
    setSection()
    window.addEventListener('scroll', setSection, { passive: true })
    window.addEventListener('resize', setSection)
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('scroll', setSection)
      window.removeEventListener('resize', setSection)
      document.removeEventListener('click', onClick)
    }
  }, [])
  return (
    <div className={fast ? 'fast' : 'world'}>
      <Header active={active} />
      <Controls />
      {fast ? (
        <Quick open={open} />
      ) : (
        <React.Suspense fallback={null}>
          <Lab open={open} active={active} sections={sections} />
        </React.Suspense>
      )}
      {modal === 'secret' && <Secret close={() => open(null)} />}
      {typeof modal === 'number' && <Case index={modal} fast={fast} close={() => open(null)} />}
    </div>
  )
}
createRoot(document.getElementById('root')).render(<App />)
