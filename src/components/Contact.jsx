import { contactEmail } from '../data/site'

export default function Contact() {
  return (
    <section id="contato" className="section contact">
      <div className="container contact-inner">
        <div>
          <h2>Tem um projeto em mente?</h2>
          <p>
            Conte o que você precisa, o prazo e onde vai ser usado. Respondemos por e-mail em{' '}
            <a className="contact-email" href={`mailto:${contactEmail}`}>{contactEmail}</a>.
          </p>
        </div>
        <a href={`mailto:${contactEmail}`} className="btn btn-dark">Enviar e-mail</a>
      </div>
    </section>
  )
}
