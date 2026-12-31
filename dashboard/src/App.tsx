import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { template, validate, type Review } from './model'
import { ControlList } from './components/ControlList'
import { EvidencePanel } from './components/EvidencePanel'
import { ReviewHeader } from './components/ReviewHeader'
import './style.css'

function App() {
  const [review, setReview] = useState(template)
  const [selected, select] = useState('C01')
  const [filter, setFilter] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const rows = review.controls.filter(c => !filter || c.state === filter)
  const active = rows.find(c => c.id === selected) ?? rows[0]

  function show(next: Review) {
    setReview(next)
    setFilter('')
    select(next.controls[0].id)
    setError('')
  }

  async function load(file: File) {
    setBusy(true)
    try {
      if (file.size > 100_000) throw new Error('Select a JSON file of 100 KB or less.')
      show(validate(JSON.parse(await file.text())))
    } catch (err) {
      setError(err instanceof SyntaxError ? 'Invalid JSON. Check the file syntax.' :
        err instanceof Error ? err.message : 'Unable to read the file.')
    } finally {
      setBusy(false)
    }
  }

  return <main>
    <ReviewHeader review={review} load={load} reset={() => show(template)} busy={busy} />
    {error && <p className="error" role="alert">{error} Current review unchanged.</p>}
    <div className="workspace">
      <ControlList rows={rows} selected={active?.id} filter={filter} onFilter={setFilter}
        onSelect={id => {
          select(id)
          requestAnimationFrame(() => document.getElementById('detail')?.focus())
        }} />
      {active && <div>
        <EvidencePanel control={active} />
        <a className="back" href="#controls">↑ Back to controls</a>
      </div>}
    </div>
    <div className="print">{review.controls.map(c => <EvidencePanel key={c.id} control={c} print />)}</div>
  </main>
}

createRoot(document.getElementById('root')!).render(<App />)
