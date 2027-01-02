import { projects } from '../data/site'
import Carousel from './Carousel'

export default function Works() {
  return (
    <section id="projetos" className="section">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">Projetos</h2>
          <p className="section-lead">
            Jogos, séries animadas, clipes e peças de divulgação que saíram do nosso estúdio.
          </p>
        </div>

        <div className="works-grid">
          {projects.map((p) => (
            <article key={p.id} className="work">
              <div className="work-media">
                {p.images?.length > 1 ? (
                  <Carousel images={p.images} label={p.title} />
                ) : (
                  <img src={p.image} alt={p.title} loading="lazy" />
                )}
              </div>
              <div className="work-info">
                <p className="work-category">{p.category}</p>
                <h3 className="work-title">{p.title}</h3>
                {p.description && <p className="work-desc">{p.description}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
