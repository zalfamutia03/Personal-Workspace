
import { useEffect, useRef, useState } from 'react'

import {
  GraduationCap,
  Code2,
  Award,
  BriefcaseBusiness,
  MapPin,
  ArrowUpRight,
  Download,
  Puzzle,
  ChartNoAxesCombined,
  Brain,
  Scan,
  RefreshCw,
  Lightbulb,
  BookOpen,
  Target,
  X,
  ZoomIn,
  ShieldCheck,
} from 'lucide-react'

import {
  profile,
  skillGroups,
  softSkills,
  certifications,
  experiences,
} from '../data/profile'

const softSkillIcons = [
  Puzzle,
  ChartNoAxesCombined,
  Brain,
  Scan,
  RefreshCw,
  Lightbulb,
  BookOpen,
  Target,
]

export default function About() {
  const [selectedCertificate, setSelectedCertificate] =
    useState<string | null>(null)

  const [selectedTitle, setSelectedTitle] =
    useState('')

  const dialogRef =
    useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) return

    if (selectedCertificate && !dialog.open) {
      dialog.showModal()
    }

    if (!selectedCertificate && dialog.open) {
      dialog.close()
    }
  }, [selectedCertificate])

  function openCertificate(
    image: string,
    title: string,
  ) {
    setSelectedCertificate(image)
    setSelectedTitle(title)
  }

  function closeCertificate() {
    setSelectedCertificate(null)
    setSelectedTitle('')
  }

  return (
    <div className="profile-page">

      {/* PAGE HEADER */}

      <header className="profile-page-header tech-grid">
        <div className="section-code">
          Personal Profile
        </div>

        <h1>Behind the interface.</h1>

        <p>
          My background, technical interests,
          and journey in technology.
        </p>
      </header>

      {/* PERSONAL INTRODUCTION */}

      <section className="about-introduction">
        <div className="about-photo-panel">
          <div className="section-code">
            Profile
          </div>

          <img
            src={`${import.meta.env.BASE_URL}${profile.image}`}
            alt={profile.name}
            className="about-photo"
          />

          <h3>{profile.name}</h3>

          <p>{profile.role}</p>

          <div className="about-location">
            <MapPin size={14} />

            {profile.location}
          </div>
        </div>

        <div className="about-introduction-content">
          <div className="section-code">
            Introduction
          </div>

          <h2>A little about me.</h2>

          <p>{profile.introduction}</p>

          <p>{profile.biography}</p>

          {profile.cv && (
            <a
              href={`${import.meta.env.BASE_URL}${profile.cv}`}
              download
              className="profile-action-primary"
            >
              <Download size={17} />

              Download CV
            </a>
          )}
        </div>
      </section>

      {/* EDUCATION */}

      <section className="profile-section">
        <div className="section-code">
          Academic Background
        </div>

        <div className="profile-section-heading">
          <GraduationCap
            size={25}
            strokeWidth={1.4}
          />

          <h2>Education</h2>
        </div>

        <div className="education-list">
          {profile.education.map((education) => (
            <article
              key={education.institution}
              className="education-item"
            >
              <div className="education-icon">
                <GraduationCap
                  size={27}
                  strokeWidth={1.3}
                />
              </div>

              <div className="education-content">
                <h3>
                  {education.institution}
                </h3>

                {education.degree && (
                  <p>{education.degree}</p>
                )}

                {education.period && (
                  <span className="education-period">
                    {education.period}
                  </span>
                )}

                {education.description && (
                  <p>{education.description}</p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* HARD SKILLS */}

      <section className="profile-section">
        <div className="section-code">
          Technical Skills
        </div>

        <div className="profile-section-heading">
          <Code2
            size={25}
            strokeWidth={1.4}
          />

          <h2>Hard skills</h2>
        </div>

        <div className="skills-directory">
          {skillGroups.map((group) => (
            <div
              key={group.id}
              className="skill-group"
            >
              <div className="skill-group-title">
                <h3>{group.title}</h3>
              </div>

              <div className="skill-group-tags">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="technical-skill"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SOFT SKILLS */}

      <section className="profile-section">
        <div className="section-code">
          Personal Competencies
        </div>

        <div className="profile-section-heading">
          <Brain
            size={25}
            strokeWidth={1.4}
          />

          <h2>Soft skills</h2>
        </div>

        <div className="soft-skills-grid">
          {softSkills.map((skill, index) => {
            const Icon =
              softSkillIcons[index] || Target

            return (
              <article
                key={skill.id}
                className="soft-skill-card"
              >
                <div className="soft-skill-top">
                  <div className="soft-skill-icon">
                    <Icon
                      size={23}
                      strokeWidth={1.4}
                    />
                  </div>
                </div>

                <h3>{skill.title}</h3>

                <p>{skill.description}</p>
              </article>
            )
          })}
        </div>
      </section>

      {/* EXPERIENCE */}

      {experiences.length > 0 && (
        <section className="profile-section">
          <div className="section-code">
            Professional Journey
          </div>

          <div className="profile-section-heading">
            <BriefcaseBusiness
              size={25}
              strokeWidth={1.4}
            />

            <h2>Experience</h2>
          </div>

          <div className="experience-list">
            {experiences.map((experience, index) => (
              <article
                key={index}
                className="experience-item"
              >
                <span className="experience-period">
                  {experience.period}
                </span>

                <h3>{experience.role}</h3>

                <h4>
                  {experience.organization}
                </h4>

                <p>{experience.description}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* CERTIFICATIONS */}

      {certifications.length > 0 && (
        <section className="profile-section">
          <div className="section-code">
            Credentials
          </div>

          <div className="profile-section-heading">
            <Award
              size={25}
              strokeWidth={1.4}
            />

            <h2>Certifications</h2>
          </div>

          <div className="certification-grid">
            {certifications.map((certificate) => (
              <article
                key={certificate.title}
                className="certification-item"
              >
                {certificate.image ? (
                  <button
                    type="button"
                    className="certificate-image-button"
                    onClick={() =>
                      openCertificate(
                        certificate.image!,
                        certificate.title,
                      )
                    }
                    aria-label={
                      `View ${certificate.title}`
                    }
                  >
                    <img
                      src={`${import.meta.env.BASE_URL}${certificate.image}`}
                      alt={certificate.title}
                      loading="lazy"
                    />

                    <span className="certificate-zoom">
                      <ZoomIn size={18} />
                    </span>
                  </button>
                ) : (
                  <div className="certificate-placeholder tech-grid">
                    <Award
                      size={42}
                      strokeWidth={1}
                    />
                  </div>
                )}

                <div className="certification-content">
                  <div className="certificate-top">
                    <span>
                      Certificate
                    </span>

                    <ShieldCheck
                      size={20}
                      strokeWidth={1.4}
                    />
                  </div>

                  <h3>
                    {certificate.title}
                  </h3>

                  <p>
                    {certificate.issuer}
                  </p>

                  {certificate.description && (
                    <p className="certificate-description">
                      {certificate.description}
                    </p>
                  )}

                  <div className="certificate-metadata">
                    <div>
                      <span>Issued</span>

                      <p>
                        {certificate.issuedDate ||
                          certificate.year}
                      </p>
                    </div>

                    {certificate.expirationDate && (
                      <div>
                        <span>Valid Until</span>

                        <p>
                          {certificate.expirationDate}
                        </p>
                      </div>
                    )}

                    {certificate.credentialId && (
                      <div className="credential-id">
                        <span>
                          Credential ID
                        </span>

                        <p>
                          {certificate.credentialId}
                        </p>
                      </div>
                    )}
                  </div>

                  {certificate.skills &&
                    certificate.skills.length > 0 && (
                      <div className="certificate-skills">
                        {certificate.skills.map(
                          (skill) => (
                            <span
                              key={skill}
                              className="technical-skill"
                            >
                              {skill}
                            </span>
                          ),
                        )}
                      </div>
                    )}

                  <div className="certificate-actions">
                    {certificate.image && (
                      <button
                        type="button"
                        className="credential-link"
                        onClick={() =>
                          openCertificate(
                            certificate.image!,
                            certificate.title,
                          )
                        }
                      >
                        <ZoomIn size={15} />

                        View certificate
                      </button>
                    )}

                    {certificate.credentialUrl && (
                      <a
                        href={certificate.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="credential-link"
                      >
                        Verify credential

                        <ArrowUpRight size={15} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* CERTIFICATE IMAGE VIEWER */}

      <dialog
        ref={dialogRef}
        className="certificate-modal"
        aria-labelledby="certificate-modal-title"
        onClose={closeCertificate}
        onClick={(event) => {
          if (
            event.target ===
            event.currentTarget
          ) {
            closeCertificate()
          }
        }}
      >
        {selectedCertificate && (
          <div className="certificate-modal-content">
            <header className="certificate-modal-header">
              <div>
                <span>
                  Certificate Viewer
                </span>

                <h3 id="certificate-modal-title">
                  {selectedTitle}
                </h3>
              </div>

              <button
                type="button"
                className="certificate-modal-close"
                onClick={closeCertificate}
                aria-label="Close certificate"
                autoFocus
              >
                <X size={23} />
              </button>
            </header>

            <img
              src={`${import.meta.env.BASE_URL}${selectedCertificate}`}
              alt={selectedTitle}
              className="certificate-modal-image"
            />

            <footer className="certificate-modal-footer">
              <span>
                Original Certificate
              </span>

              <a
                href={`${import.meta.env.BASE_URL}${selectedCertificate}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open full image

                <ArrowUpRight size={15} />
              </a>
            </footer>
          </div>
        )}
      </dialog>
    </div>
  )
}
