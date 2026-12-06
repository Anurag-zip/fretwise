import { useState } from 'react'
import { creditFor } from '../../course/guitar/image-credits'

/**
 * An optional photo for a step: public/guitar/<stepId>.webp, then .jpg. Shows nothing if
 * neither exists. Photos from Wikimedia Commons carry their credit as the caption.
 */
export default function StepPhoto({ stepId, alt }: { stepId: string; alt: string }) {
  const sources = [`/guitar/${stepId}.webp`, `/guitar/${stepId}.jpg`]
  const [state, setState] = useState({ stepId, attempt: 0, loaded: false })
  const current = state.stepId === stepId ? state : { stepId, attempt: 0, loaded: false }
  if (current.attempt >= sources.length) return null
  const credit = creditFor(stepId)
  return (
    <figure className={current.loaded ? 'overflow-hidden rounded-2xl border border-line' : 'hidden'}>
      <img
        src={sources[current.attempt]}
        alt={credit?.alt ?? alt}
        loading="lazy"
        className="max-h-96 w-full object-cover"
        onLoad={() => setState({ ...current, loaded: true })}
        onError={() => setState({ ...current, attempt: current.attempt + 1 })}
      />
      {credit && (
        <figcaption className="bg-panel px-3 py-2 text-xs text-muted">
          Photo: {credit.author}, {credit.license},{' '}
          <a href={credit.source} target="_blank" rel="noreferrer" className="underline hover:text-cream">
            Wikimedia Commons
          </a>
        </figcaption>
      )}
    </figure>
  )
}
