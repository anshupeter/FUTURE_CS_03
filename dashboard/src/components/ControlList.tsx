import { states, type Control } from '../model'
import { Icon } from './ReviewHeader'

export function Status({ state }: Pick<Control, 'state'>) {
  return <span className={'status ' + state}>{states[state]}</span>
}

type Props = {
  rows: Control[], selected?: string, filter: string,
  onFilter: (filter: string) => void, onSelect: (id: string) => void,
}

export function ControlList({ rows, selected, filter, onFilter, onSelect }: Props) {
  return <section className="list paper" aria-labelledby="controls">
    <div className="listHead">
      <h2 id="controls" tabIndex={-1}>Controls</h2>
      <select aria-label="Filter by review status" value={filter} onChange={e => onFilter(e.target.value)}>
        <option value="">All statuses</option>
        {Object.entries(states).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select>
    </div>
    {rows.map(c => <button key={c.id} className="row" aria-current={selected === c.id}
      aria-controls="detail" onClick={() => onSelect(c.id)}>
      <code>{c.id}</code><strong>{c.label}</strong><Status state={c.state} /><Icon name="next" />
    </button>)}
    {!rows.length && <div className="empty">
      <p role="status">No controls match this status.</p>
      <button onClick={() => onFilter('')}>Clear filters</button>
    </div>}
  </section>
}
