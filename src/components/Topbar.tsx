
import { useEffect, useState } from 'react'
import {
  Menu,
  ChevronRight,
  Command,
} from 'lucide-react'

interface TopbarProps {
  activePage: string
  onMenuClick: () => void
}

const pageLabels: Record<string, string> = {
  overview: 'Overview',
  development: 'Development',
  analytics: 'Data Analytics',
  ai: 'AI Lab',
  about: 'About Me',
  contact: 'Contact',
}

export default function Topbar({
  activePage,
  onMenuClick,
}: TopbarProps) {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => window.clearInterval(timer)
  }, [])

  const formattedTime = time.toLocaleTimeString('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          className="mobile-menu"
          onClick={onMenuClick}
          aria-label="Open navigation"
        >
          <Menu size={22} />
        </button>

        <Command size={17} className="topbar-command" />

        <span className="breadcrumb-root">Workspace</span>

        <ChevronRight size={15} className="breadcrumb-arrow" />

        <span className="breadcrumb-current">
          {pageLabels[activePage]}
        </span>
      </div>

      <div className="topbar-right">
        <div className="workspace-status">
          <span className="status-dot" />
          <span>ONLINE</span>
        </div>

        <div className="topbar-separator" />

        <div className="workspace-clock">
          {formattedTime}
          <span> WIB</span>
        </div>
      </div>
    </header>
  )
}
