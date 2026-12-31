import { useRef } from 'react'
import type { Review } from '../model'

const paths = {
  import: 'M12 16V3m-5 5 5-5 5 5M4 14v6h16v-6',
  reset: 'M3 4v6h6M4 10a8.5 8.5 0 1 1 1 7',
  print: 'M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1',
  images: 'M3 4h18v16H3zM3 16l6-6 5 5 3-3 4 4M16 8h.1',
  controls: 'M8 5h13M8 12h13M8 19h13M2 5l1 1 2-2M2 12l1 1 2-2M2 19l1 1 2-2',
  next: 'M9 6l6 6-6 6',
  file: 'M5 3h9l5 5v13H5zM14 3v6h5M9 13h6m-6 4h4',
  layers: 'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
}

export function Icon({ name }: { name: keyof typeof paths }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={paths[name]} />
  </svg>
}

type Props = { review: Review, load: (file: File) => void, reset: () => void, busy: boolean }

export function ReviewHeader({ review, load, reset, busy }: Props) {
  const picker = useRef<HTMLInputElement>(null)
  const reviewed = review.controls.filter(c => c.state !== 'pending').length
  const isTemplate = review.mode === 'template'
  return <header>
    <div className="top">
      <div className="brand">
        <span className="mark"><Icon name="layers" /></span>
        <div>
          <h1>API review desk</h1>
          <div className="case">{review.api} <span className="mode">{isTemplate ? 'Template' : 'Review'}</span></div>
        </div>
      </div>
      <div className="tools">
        <input hidden ref={picker} type="file" accept=".json,application/json" onChange={e => {
          const file = e.target.files?.[0]
          if (file) load(file)
          e.target.value = ''
        }} />
        <button className="primary" disabled={busy} onClick={() => picker.current?.click()}><Icon name="import" />Import JSON</button>
        <button disabled={busy} onClick={reset}><Icon name="reset" />Reset</button>
        <button onClick={() => window.print()}><Icon name="print" />Print</button>
      </div>
    </div>
    <div className="progress" role="status">
      <div><Icon name="images" /><span><b>{review.evidence.length} of 4</b> images recorded</span></div>
      <div><Icon name="controls" /><span><b>{reviewed} of 6</b> controls reviewed</span>
        <span className="meter" aria-hidden="true">{review.controls.map((c,i) =>
          <i key={c.id} className={i < reviewed ? 'filled' : ''} />)}</span>
      </div>
    </div>
    <p className="hint">{isTemplate ? 'Choose Import JSON to open a sanitized local review (up to 100 KB).' :
      'Image counts come from your file. Check each image separately.'} Data stays in this tab.</p>
  </header>
}
