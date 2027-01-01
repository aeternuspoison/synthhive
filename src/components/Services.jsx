import { services } from '../data/site'

export default function Services() {
  return (
    <section id="servicos" className="section">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">Serviços</h2>
          <p className="section-lead">
            Atendemos desde uma peça avulsa até a produção completa de um jogo ou série.
          </p>
        </div>

        <ul className="services">
          {services.map((s) => (
            <li key={s.name} className="service">
              <h3>{s.name}</h3>
              <p>{s.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
