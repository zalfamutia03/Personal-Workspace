
import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Fingerprint, ScanLine } from 'lucide-react'

export default function IdentityCore() {
  const [rotation, setRotation] = useState({
    x: 0,
    y: 0,
  })

  const [isHovered, setIsHovered] = useState(false)
  const [showMonogram, setShowMonogram] = useState(false)

  const reduceMotion = useReducedMotion()

  return (
    <div
      className="identity-panel"
      onPointerMove={(event) => {
        if (reduceMotion || event.pointerType !== 'mouse') {
          return
        }

        const rect =
          event.currentTarget.getBoundingClientRect()

        const x =
          (event.clientX - rect.left) / rect.width - 0.5

        const y =
          (event.clientY - rect.top) / rect.height - 0.5

        setRotation({
          x: -y * 24,
          y: x * 24,
        })
      }}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => {
        setRotation({ x: 0, y: 0 })
        setIsHovered(false)
      }}
    >
      <div className="core-corner corner-tl" />
      <div className="core-corner corner-tr" />
      <div className="core-corner corner-bl" />
      <div className="core-corner corner-br" />

      <div className="core-header">
        <span>IDENTITY_CORE</span>

        <span className="core-status">
          <span />
          ACTIVE
        </span>
      </div>

      <motion.div
        className="core-scene"
        animate={{
          rotateX: rotation.x,
          rotateY: rotation.y,
        }}
        transition={{
          type: 'spring',
          stiffness: 120,
          damping: 20,
        }}
      >
        <div className="core-ring ring-outer" />
        <div className="core-ring ring-dashed" />
        <div className="core-ring ring-inner" />

        <div className="core-orbit orbit-a">
          <span className="orbit-node" />
        </div>

        <div className="core-orbit orbit-b">
          <span className="orbit-node" />
        </div>

        <div className="core-orbit orbit-c" />

        <button
          className="core-center"
          onClick={() => setShowMonogram(!showMonogram)}
          aria-label="Toggle identity visualization"
          aria-pressed={showMonogram}
        >
          <motion.div
            key={String(showMonogram)}
            initial={{
              opacity: 0,
              scale: reduceMotion ? 1 : 0.8,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
          >
            {showMonogram ? (
              <span className="core-monogram">
                ZMA.
              </span>
            ) : (
              <Fingerprint
                size={72}
                strokeWidth={0.85}
              />
            )}
          </motion.div>
        </button>

        <div className="core-crosshair crosshair-x" />
        <div className="core-crosshair crosshair-y" />
      </motion.div>

      <div className="core-footer">
        <div>
          <ScanLine size={13} />

          <span>
            {isHovered
              ? 'INTERACTION ACTIVE'
              : 'INTERACTIVE OBJECT'}
          </span>
        </div>

        <span>FIG_001</span>
      </div>

      <div className="core-hint">
        Click the core to switch identity
      </div>
    </div>
  )
}
