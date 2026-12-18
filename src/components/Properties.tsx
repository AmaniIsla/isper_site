import { useState } from 'react'

export default function Properties() {
  const [saved, setSaved] = useState<number[]>([])
  const properties = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85',
      title: 'Montclair Residence',
      location: 'Montclair, New Jersey',
      price: '$1,850,000',
      details: '4 Beds  •  3.5 Baths  •  3,420 Sq Ft',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85',
      title: 'Ridgewood Townhouse',
      location: 'Ridgewood, New Jersey',
      price: '$1,240,000',
      details: '3 Beds  •  3 Baths  •  2,760 Sq Ft',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85',
      title: 'Jersey Shore Retreat',
      location: 'Monmouth County, New Jersey',
      price: '$2,100,000',
      details: '5 Beds  •  4 Baths  •  4,180 Sq Ft',
    },
  ]

  return (
    <section className="properties section" id="properties">
      <div className="section-heading row-heading">
        <div>
          <p className="eyebrow">Curated New Jersey listings</p>
          <h2>Exceptional places,<br /><em>real local knowledge.</em></h2>
        </div>
        <a className="text-link" href="#contact">View all properties <span>↗</span></a>
      </div>
      <div className="property-grid">
        {properties.map((property) => (
          <article className="property-card" key={property.id}>
            <div className="property-image">
              <img src={property.image} alt={`${property.title} in ${property.location}`} />
              <span>Featured</span>
              <button
                type="button"
                aria-label={saved.includes(property.id) ? 'Remove from saved properties' : 'Save property'}
                className={saved.includes(property.id) ? 'saved' : ''}
                onClick={() => setSaved((current) => current.includes(property.id) ? current.filter((id) => id !== property.id) : [...current, property.id])}
              >
                {saved.includes(property.id) ? '♥' : '♡'}
              </button>
            </div>
            <div className="property-info">
              <p>{property.location}</p>
              <h3>{property.title}</h3>
              <div><strong>{property.price}</strong><span>{property.details}</span></div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
