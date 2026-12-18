import { useState } from 'react'

export default function Hero() {
  const [activeFilter, setActiveFilter] = useState('For Sale')

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">New Jersey property specialists</p>
        <h1 id="hero-title">Find opportunity.<br /><em>Build value.</em></h1>
        <p className="hero-description">Buy, sell, renovate, and manage property with a local team focused on every housing need.</p>
        <a className="text-link" href="#properties">Explore our properties <span>↗</span></a>
      </div>

      <div className="hero-search">
        <div className="search-tabs" role="tablist" aria-label="Listing type">
          {['For Sale', 'For Rent', 'Sold'].map((filter) => (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter}
              className={activeFilter === filter ? 'active' : ''}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
        <form className="search-form" onSubmit={(event) => event.preventDefault()}>
          <label>
            <span>Location</span>
            <input type="text" placeholder="City or neighborhood" />
          </label>
          <label>
            <span>Property type</span>
            <select defaultValue="">
              <option value="" disabled>Choose type</option>
              <option>House</option>
              <option>Multi-family</option>
              <option>Investment</option>
            </select>
          </label>
          <button type="submit" aria-label="Search properties">Search <span>→</span></button>
        </form>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=90"
          alt="Modern New Jersey area property"
        />
      </div>
    </section>
  )
}
