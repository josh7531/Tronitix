import { ArrowLeft, ArrowRight } from 'lucide-react'

function ServicePage({ service }) {
  if (!service) return null
  return (
    <section className="section service-detail-page">
      <div className="container">
        <a className="text-link service-back" href="/#services"><ArrowLeft size={16} aria-hidden="true" /> Explore all services</a>
        <div className="service-detail-hero">
          <span className="eyebrow">TRONITIX · ENGINEERING & TECHNOLOGY</span>
          <h1>{service.title}</h1>
          <p className="service-detail-intro">{service.intro}</p>
          <a className="btn" href="/#contact">Discuss your project <ArrowRight size={16} aria-hidden="true" /></a>
        </div>
        <div className="service-detail-grid">
          <section className="service-detail-panel">
            <span className="eyebrow">WHAT WE CAN WORK ON</span><h2>Project scope</h2>
            <ul>{service.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
          <section className="service-detail-panel">
            <span className="eyebrow">HOW WE APPROACH IT</span><h2>From requirements to a working solution</h2>
            <p>{service.focus}</p><p>Every project is scoped around its technical requirements, timeline and agreed deliverables.</p>
          </section>
        </div>
        <div className="service-detail-cta"><h2>Have a project in mind?</h2><p>Share your requirements and the Tronitix team can discuss the next steps.</p><a className="btn" href="/#contact">Contact Tronitix <ArrowRight size={16} aria-hidden="true" /></a></div>
      </div>
    </section>
  )
}
export default ServicePage
