import Img from './Img.jsx'
import { RevealGroup, RevealItem } from './Reveal.jsx'

const sponsors = ['nero', 'nexus', 'galactic', 'mechatech', 'galaxyz']

export default function Sponsors() {
  return (
    <section className="sponsors" aria-label="Partners">
      <RevealGroup className="container sponsors__row" stagger={0.1}>
        {sponsors.map((s) => (
          <RevealItem key={s} className="sponsors__logo">
            <Img src={`/images/logos/${s}.png`} alt={`${s} logo`} label={s.toUpperCase()} />
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  )
}
