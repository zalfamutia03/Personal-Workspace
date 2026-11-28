
import {
  LayoutGrid,
  Code2,
  ChartNoAxesCombined,
  BrainCircuit,
  UserRound,
  Mail,
  GitBranch,
  BriefcaseBusiness,
  Terminal,
  X,
} from 'lucide-react'

import { profile } from '../data/profile'

const navigation = [
  {
    id: 'overview',
    label: 'Overview',
    icon: LayoutGrid,
  },
  {
    id: 'development',
    label: 'Development',
    icon: Code2,
  },
  {
    id: 'analytics',
    label: 'Data Analytics',
    icon: ChartNoAxesCombined,
  },
  {
    id: 'ai',
    label: 'AI Lab',
    icon: BrainCircuit,
  },
  {
    id: 'about',
    label: 'About Me',
    icon: UserRound,
  },
  {
    id: 'contact',
    label: 'Contact',
    icon: Mail,
  },
]

const networks = [
  {
    label: 'GitHub',
    icon: GitBranch,
    href: profile.github,
  },
  {
    label: 'LinkedIn',
    icon: BriefcaseBusiness,
    href: profile.linkedin,
  },
]

interface SidebarProps {
  activePage: string
  onNavigate: (page: string) => void
  isOpen: boolean
  onClose: () => void
}

export default function Sidebar({
  activePage,
  onNavigate,
  isOpen,
  onClose,
}: SidebarProps) {
  return (
    <aside
      className={`sidebar ${
        isOpen ? 'sidebar-open' : ''
      }`}
    >
      <div className="sidebar-brand">
        <div className="brand-icon">
          <Terminal
            size={21}
            strokeWidth={1.7}
          />
        </div>

        <div>
          <h2>
            ZMA<span>.</span>
          </h2>

          <p>PERSONAL WORKSPACE</p>
        </div>

        <button
          className="mobile-close"
          onClick={onClose}
          aria-label="Close navigation"
        >
          <X size={20} />
        </button>
      </div>

      <div className="sidebar-content">
        <div className="sidebar-label">
          EXPLORER
        </div>

        <nav
          className="navigation"
          aria-label="Main navigation"
        >
          {navigation.map((item) => {
            const Icon = item.icon

            return (
              <button
                key={item.id}
                className={`nav-item ${
                  activePage === item.id
                    ? 'nav-active'
                    : ''
                }`}
                aria-current={
                  activePage === item.id
                    ? 'page'
                    : undefined
                }
                onClick={() => {
                  onNavigate(item.id)
                  onClose()
                }}
              >
                <Icon
                  size={18}
                  strokeWidth={1.6}
                />

                <span>{item.label}</span>

                {activePage === item.id && (
                  <span className="nav-indicator" />
                )}
              </button>
            )
          })}
        </nav>

        <div className="sidebar-divider" />

        <div className="sidebar-label">
          NETWORK
        </div>

        <div className="navigation">
          {networks.map((network) => {
            const Icon = network.icon

            return network.href ? (
              <a
                key={network.label}
                href={network.href}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-item"
              >
                <Icon
                  size={18}
                  strokeWidth={1.6}
                />

                <span>{network.label}</span>
              </a>
            ) : (
              <div
                key={network.label}
                className="nav-item network-placeholder"
              >
                <Icon
                  size={18}
                  strokeWidth={1.6}
                />

                <span>{network.label}</span>
              </div>
            )
          })}
        </div>
      </div>

      <div className="sidebar-footer">
        <div className="sidebar-divider" />

        <div className="profile-mini">
          <div className="profile-avatar">
            Z
          </div>

          <div>
            <p>{profile.name}</p>

            <span>{profile.role}</span>
          </div>
        </div>

        <div className="sidebar-version">
          WORKSPACE / V1.0
        </div>
      </div>
    </aside>
  )
}
