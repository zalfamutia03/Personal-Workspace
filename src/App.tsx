
import { useState } from 'react'

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'motion/react'

import {
  ArrowUpRight,
  Code2,
  ChartNoAxesCombined,
  BrainCircuit,
  Download,
} from 'lucide-react'

import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import InteractivePortrait from './components/InteractivePortrait'

import Projects from './sections/Projects'
import About from './sections/About'
import Contact from './sections/Contact'

import { profile } from './data/profile'
import type { ProjectCategory } from './data/projects'

import './App.css'
import './styles/portrait.css'
import './styles/projects.css'
import './styles/profile.css'

const modules = [
  {
    id: 'development',
    title: 'Development',
    description:
      'Web applications & software development.',
    icon: Code2,
  },

  {
    id: 'analytics',
    title: 'Data Analytics',
    description:
      'Transforming data into meaningful insights.',
    icon: ChartNoAxesCombined,
  },

  {
    id: 'ai',
    title: 'Artificial Intelligence',
    description:
      'Exploring intelligent systems & AI security.',
    icon: BrainCircuit,
  },
]

function isProjectCategory(
  page: string,
): page is ProjectCategory {
  return (
    page === 'development' ||
    page === 'analytics' ||
    page === 'ai'
  )
}

function App() {
  const [activePage, setActivePage] =
    useState('overview')

  const [sidebarOpen, setSidebarOpen] =
    useState(false)

  const reduceMotion = useReducedMotion()

  function navigate(page: string) {
    setActivePage(page)
    setSidebarOpen(false)

    window.scrollTo({
      top: 0,
      behavior: 'auto',
    })
  }

  return (
    <div className="workspace">
      {/* MOBILE SIDEBAR OVERLAY */}

      {sidebarOpen && (
        <button
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close navigation"
        />
      )}

      {/* SIDEBAR */}

      <Sidebar
        activePage={activePage}
        onNavigate={navigate}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* MAIN WORKSPACE */}

      <div className="workspace-main">
        <Topbar
          activePage={activePage}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="workspace-content">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : 8,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: reduceMotion ? 0 : -8,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.2,
              }}
            >
              {activePage === 'overview' ? (
                <>
                  {/* HERO SECTION */}

                  <section className="hero tech-grid">
                    <div className="hero-content">
                      <div className="section-code">
                        INTERFACE
                      </div>

                      <div className="hero-intro">
                        HELLO, I'M
                      </div>

                      <h1>
                        Zalfa Mutia
                        <br />
                        <span>Anwar.</span>
                      </h1>

                      <p className="hero-description">
                        An IT student exploring the
                        intersection of software
                        development, data analytics,
                        and artificial intelligence.
                      </p>

                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          className="primary-button"
                          onClick={() =>
                            navigate('development')
                          }
                        >
                          Explore my work

                          <ArrowUpRight size={18} />
                        </button>

                        {profile.cv && (
                          <a
                            href={`${import.meta.env.BASE_URL}${profile.cv}`}
                            download
                            className="primary-button"
                          >
                            <Download size={17} />

                            Download CV
                          </a>
                        )}
                      </div>
                    </div>

                    {/* INTERACTIVE PORTRAIT */}

                    <div className="hero-visual">
                      <InteractivePortrait />
                    </div>
                  </section>

                  {/* WORKSPACE MODULES */}

                  <section className="modules-section">
                    <div className="section-header">
                      <div>
                        <div className="section-code">
                          DIRECTORY
                        </div>

                        <h2>
                          Explore my workspace
                        </h2>
                      </div>

                      <span className="section-meta">
                        {modules.length} MODULES
                      </span>
                    </div>

                    <div className="modules-grid">
                      {modules.map((module) => {
                        const Icon = module.icon

                        return (
                          <button
                            key={module.id}
                            className="module-card"
                            onClick={() =>
                              navigate(module.id)
                            }
                          >
                            <div
                              className="module-top"
                              style={{
                                justifyContent: 'flex-end',
                              }}
                            >
                              <ArrowUpRight size={18} />
                            </div>

                            <Icon
                              size={32}
                              strokeWidth={1.3}
                              className="module-icon"
                            />

                            <h3>{module.title}</h3>

                            <p>
                              {module.description}
                            </p>
                          </button>
                        )
                      })}
                    </div>
                  </section>
                </>
              ) : isProjectCategory(activePage) ? (
                <Projects category={activePage} />
              ) : activePage === 'about' ? (
                <About />
              ) : activePage === 'contact' ? (
                <Contact />
              ) : null}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* FOOTER */}

        <footer className="workspace-footer">
          <span>
            © 2026 ZALFA MUTIA ANWAR
          </span>

          <span>
            DESIGN & DEVELOPMENT / V1.0
          </span>
        </footer>
      </div>
    </div>
  )
}

export default App
