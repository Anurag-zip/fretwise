import { Link, useParams } from 'react-router-dom'
import { Images, Route } from 'lucide-react'
import TheoryTopic from './TheoryTopic'
import Diagram from '../components/guitar/Diagrams'
import { StepStatusDot } from '../components/guitar/GuitarUI'
import { autoDiagram } from '../course/guitar/autoDiagram'
import { stepsForTopic } from '../course/guitarPath'
import { useAuth } from '../lib/auth'
import { useGuitarProgress } from '../state/guitarProgress'
import { useGuitarPath } from '../state/guitarPath'
import { useSyllabus } from '../state/syllabus'

/** A Guitar Knowledge Library topic: the Music Theory topic layout plus a diagram and the steps that use it. */
export default function GuitarLibraryTopic() {
  return <TheoryTopic library extra={<LibraryExtras />} />
}

function LibraryExtras() {
  const { topicId = '' } = useParams()
  const syllabus = useSyllabus()
  const idx = useGuitarPath()
  const { user } = useAuth()
  const { statusOf } = useGuitarProgress(user!.uid)
  const topic = syllabus && syllabus !== 'error' ? syllabus.byId.get(topicId)?.topic : undefined
  const steps = idx && idx !== 'error' ? stepsForTopic(idx, topicId) : []
  if (!topic) return null
  return (
    <>
      <section className="card p-5">
        <h2 className="mb-3 flex items-center gap-2 font-display text-xl">
          <Images size={18} className="text-rose" /> Diagram
        </h2>
        <Diagram key={topicId} spec={autoDiagram(`${topic.title} ${topic.guitarPath}`)} />
      </section>
      <section className="card p-5">
        <h2 className="mb-3 flex items-center gap-2 font-display text-xl">
          <Route size={18} className="text-amber" /> In the Guitar Path
        </h2>
        {steps.length ? (
          <ul className="space-y-1">
            {steps.map((e) => (
              <li key={e.step.id}>
                <Link to={`/guitar/step/${e.step.id}`} className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-panel-2">
                  <StepStatusDot status={statusOf(e.step.id)} />
                  <span className="w-16 shrink-0 font-mono text-xs text-muted">{e.step.id}</span>
                  <span className="flex-1">{e.step.skill}</span>
                  <span className="text-xs text-muted">Stage {e.stage.number}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted">No Guitar Path step points at this topic directly. It is background knowledge: read it when it comes up.</p>
        )}
      </section>
    </>
  )
}
