
import { useState } from 'react'

import {
  motion,
  useReducedMotion,
} from 'motion/react'

import {
  ScanFace,
  Crosshair,
  MapPin,
} from 'lucide-react'

export default function InteractivePortrait() {
  const [rotation, setRotation] = useState({
    x: 0,
    y: 0,
  })

  const [isHovered, setIsHovered] = useState(false)

  const [imageError, setImageError] = useState(false)

  const reduceMotion = useReducedMotion()

  return (
    <div
      className="portrait-panel"
      onPointerMove={(event) => {
        if (
          reduceMotion ||
          event.pointerType !== 'mouse'
        ) {
          return
        }

        const rect =
          event.currentTarget.getBoundingClientRect()

        const x =
          (event.clientX - rect.left) / rect.width - 0.5

        const y =
          (event.clientY - rect.top) / rect.height - 0.5

        setRotation({
          x: -y * 12,
          y: x * 12,
        })
      }}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => {
        setRotation({ x: 0, y: 0 })
        setIsHovered(false)
      }}
    >
      <div className="portrait-header">
        <div className="portrait-header-label">
          <ScanFace
            size={15}
            strokeWidth={1.5}
          />

          <span>PERSONAL IDENTITY</span>
        </div>
      </div>

      <motion.div
        className="portrait-scene"
        animate={{
          rotateX: rotation.x,
          rotateY: rotation.y,
        }}
        transition={{
          type: 'spring',
          stiffness: 150,
          damping: 24,
        }}
      >
        <div className="portrait-decoration portrait-ring-one" />

        <div className="portrait-decoration portrait-ring-two" />

        <div className="portrait-frame">
          <div className="portrait-corner portrait-tl" />

          <div className="portrait-corner portrait-tr" />

          <div className="portrait-corner portrait-bl" />

          <div className="portrait-corner portrait-br" />

          {!imageError ? (
            <img
              src={`${import.meta.env.BASE_URL}profile.jpg`}
              alt="Portrait of Zalfa Mutia Anwar"
              className="portrait-image"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="portrait-fallback">
              <span>ZMA.</span>

              <p>PERSONAL PORTRAIT</p>
            </div>
          )}

          <div className="portrait-shade" />

          <div
            className="portrait-image-label"
            style={{
              justifyContent: 'flex-end',
            }}
          >
            <Crosshair
              size={16}
              strokeWidth={1.3}
            />
          </div>
        </div>

        <div className="portrait-side-label">
          DIGITAL WORKSPACE — 2026
        </div>
      </motion.div>

      <div className="portrait-information">
        <div>
          <span className="portrait-name">
            Zalfa Mutia Anwar
          </span>

          <span className="portrait-role">
            Information Technology Student
          </span>
        </div>

        <Crosshair
          size={23}
          strokeWidth={1}
          className="portrait-information-icon"
        />
      </div>

      <div className="portrait-footer">
        <div className="portrait-location">
          <MapPin
            size={12}
            strokeWidth={1.5}
          />

          <span>
            SEMARANG, INDONESIA
          </span>
        </div>

        {isHovered && (
          <div className="portrait-status">
            <span className="portrait-status-dot" />

            <span>
              INTERACTIVE
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
