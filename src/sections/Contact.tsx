
import {
  Mail,
  GitBranch,
  BriefcaseBusiness,
  MapPin,
  ArrowUpRight,
  Download,
} from 'lucide-react'

import { profile } from '../data/profile'

export default function Contact() {
  const contactMethods = [
    {
      id: '01',
      label: 'Email',
      description: 'Professional inquiries',
      value: profile.email,
      href: profile.email
        ? `mailto:${profile.email}`
        : '',
      icon: Mail,
      external: false,
    },

    {
      id: '02',
      label: 'LinkedIn',
      description: 'Professional network',
      value: profile.linkedin,
      href: profile.linkedin,
      icon: BriefcaseBusiness,
      external: true,
    },

    {
      id: '03',
      label: 'GitHub',
      description: 'Repositories and projects',
      value: profile.github,
      href: profile.github,
      icon: GitBranch,
      external: true,
    },
  ]

  return (
    <div className="profile-page">
      <header className="profile-page-header tech-grid">
        <div className="section-code">
          COMMUNICATION
        </div>

        <h1>Let's connect.</h1>

        <p>
          Interested in discussing projects,
          professional opportunities, or technology?
          Feel free to get in touch.
        </p>
      </header>

      <section className="contact-directory">
        <div className="section-code">
          COMMUNICATION CHANNELS
        </div>

        <h2>Find me online.</h2>

        <div className="contact-list">
          {contactMethods.map((method) => {
            const Icon = method.icon

            const content = (
              <>
                <div className="contact-method-icon">
                  <Icon
                    size={25}
                    strokeWidth={1.4}
                  />
                </div>

                <div className="contact-method-content">
                  <h3>{method.label}</h3>

                  <p>{method.description}</p>
                </div>

                <ArrowUpRight
                  size={21}
                  className="contact-arrow"
                />
              </>
            )

            return method.href ? (
              <a
                key={method.id}
                href={method.href}
                target={
                  method.external
                    ? '_blank'
                    : undefined
                }
                rel={
                  method.external
                    ? 'noopener noreferrer'
                    : undefined
                }
                className="contact-method"
              >
                {content}
              </a>
            ) : (
              <div
                key={method.id}
                className="contact-method contact-disabled"
              >
                {content}
              </div>
            )
          })}
        </div>
      </section>

      <section className="contact-location-panel">
        <MapPin
          size={30}
          strokeWidth={1.2}
        />

        <div>
          <div className="section-code">
            LOCATION
          </div>

          <h3>{profile.location}</h3>

          <p>
            Western Indonesia Time — UTC+7
          </p>
        </div>
      </section>

      {profile.cv && (
        <section className="contact-cv-panel">
          <div>
            <div className="section-code">
              PROFESSIONAL DOCUMENT
            </div>

            <h2>Curriculum Vitae</h2>

            <p>
              Download my CV for more information
              about my academic and technical background.
            </p>
          </div>

          <a
            href={`${import.meta.env.BASE_URL}${profile.cv}`}
            download
            className="profile-action-primary"
          >
            <Download size={18} />

            Download CV
          </a>
        </section>
      )}
    </div>
  )
}
