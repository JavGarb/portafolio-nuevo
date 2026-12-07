import { useRef, type PointerEvent } from 'react'
import './ThresholdMembrane.css'

function ThresholdMembrane() {
  const stageRef = useRef<HTMLDivElement>(null)

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch') return

    const stage = stageRef.current
    if (!stage) return

    const bounds = stage.getBoundingClientRect()
    if (bounds.width === 0 || bounds.height === 0) return

    const pointerX = Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width) * 2 - 1))
    const pointerY = Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height) * 2 - 1))

    stage.style.setProperty('--pointer-x', String(Number(pointerX.toFixed(3))))
    stage.style.setProperty('--pointer-y', String(Number(pointerY.toFixed(3))))
    stage.style.setProperty('--pointer-tilt-x', `${(-pointerY * 8).toFixed(2)}deg`)
    stage.style.setProperty('--pointer-tilt-y', `${(pointerX * 10).toFixed(2)}deg`)
  }

  function resetPointer() {
    const stage = stageRef.current
    if (!stage) return

    stage.style.setProperty('--pointer-x', '0')
    stage.style.setProperty('--pointer-y', '0')
    stage.style.setProperty('--pointer-tilt-x', '0deg')
    stage.style.setProperty('--pointer-tilt-y', '0deg')
  }

  return (
    <div
      aria-hidden="true"
      className="membrane-stage"
      data-testid="threshold-membrane"
      onPointerLeave={resetPointer}
      onPointerMove={handlePointerMove}
      ref={stageRef}
    >
      <div className="membrane-stage__scene">
        <div className="membrane-stage__float">
          <span className="membrane__loop membrane__loop--rear" />
          <span className="membrane__loop membrane__loop--middle" />
          <span className="membrane__fold" />
          <span className="membrane__loop membrane__loop--front" />
          <span className="membrane__aperture" />
        </div>
      </div>
      <span className="membrane-stage__label membrane-stage__label--top">FORM 01 / THRESHOLD</span>
      <span className="membrane-stage__label membrane-stage__label--bottom">A SURFACE IN MOTION</span>
      <span className="membrane-stage__index">J—01</span>
    </div>
  )
}

export default ThresholdMembrane
