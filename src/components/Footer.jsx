import { socials } from '../data/site'

export default function Footer() {
  const active = socials.filter((s) => s.url)

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a href="#top" className="logo">Synth<span>Hive</span></a>

        {active.length > 0 && (
          <ul className="footer-links">
            {active.map((s) => (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noreferrer">{s.name}</a>
              </li>
            ))}
          </ul>
        )}

        <p>© {new Date().getFullYear()} SynthHive Studio</p>
      </div>
    </footer>
  )
}
