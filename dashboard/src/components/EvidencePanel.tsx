import { plan, views, type Control } from '../model'
import { Status } from './ControlList'
import { ScenarioSummary } from './ScenarioSummary'
import { Icon } from './ReviewHeader'

export function EvidencePanel({ control, print = false }: { control: Control, print?: boolean }) {
  const { id, label, state, observation, limitation, evidenceIds } = control
  const { question, request, ids } = plan[id]
  return <article className="paper detail">
    <div className="body">
      <div className="line">
        <h2 id={print ? undefined : 'detail'} tabIndex={-1}><code>{id}</code> {label}</h2>
        <Status state={state} />
      </div>
      <p className="question">{question}</p>
      <p className="request">Planned <code>{request}</code></p>
      <div className="facts">
        <h3>Observation</h3>
        <p>{observation || 'No observation recorded.'}</p>
        <h3>Evidence</h3>
        <ul>{ids.map(e => <li key={e}>
          <Icon name="file" /><code>{e}</code> <span>{views[e]}</span>
          <b>{evidenceIds.includes(e) ? 'Cited' : 'Not cited'}</b>
        </li>)}</ul>
        <h3>Limitations</h3>
        <p>{limitation || 'No limitations recorded yet.'}</p>
      </div>
    </div>
    <ScenarioSummary control={control} />
  </article>
}
