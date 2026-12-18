export default function Services() {
  const services = [
    {
      number: '01',
      icon: '⌂',
      title: 'Buy & sell homes',
      description: 'Guidance for buyers and sellers, with local market insight and hands-on representation.',
      label: 'Explore buying and selling',
    },
    {
      number: '02',
      icon: '⌖',
      title: 'Renovation & flipping',
      description: 'Plan renovations, strengthen property value, and move projects from acquisition to resale.',
      label: 'Explore property projects',
    },
    {
      number: '03',
      icon: '◎',
      title: 'Housing & consulting',
      description: 'Realtor, financial, investment, and general housing guidance tailored to your goals.',
      label: 'Book a consultation',
    },
  ]

  return (
    <section className="services section" id="services">
      <div className="section-heading">
        <p className="eyebrow">Our services</p>
        <h2>Property help that<br /><em>moves with you.</em></h2>
      </div>
      <div className="service-grid">
        {services.map((service) => (
          <article key={service.number}>
            <span className="service-number">{service.number}</span>
            <div className="service-icon" aria-hidden="true">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <a href="#contact" aria-label={service.label}>Learn more <span>→</span></a>
          </article>
        ))}
      </div>
    </section>
  )
}
