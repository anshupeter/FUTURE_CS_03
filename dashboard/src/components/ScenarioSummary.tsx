import { rating, type Control } from '../model'
import { Icon } from './ReviewHeader'

export function ScenarioSummary({ control }: { control: Control }) {
  const { scenario, likelihood, impact, action } = control
  const band = rating(control)
  return <section className="scenario">
    <div className="line">
      <h3><Icon name="layers" />Conditional SaaS risk</h3>
      <strong className={band}>{band}</strong>
    </div>
    {likelihood && impact && <p>Likelihood {likelihood} × impact {impact} = {likelihood * impact}</p>}
    <p>{scenario || 'No hypothetical business impact recorded.'}</p>
    <p><b>Proposed action</b> {action || 'Pending'}</p>
  </section>
}
