import { useState } from 'react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section className="contact" id="contact">
      <div>
        <p className="eyebrow">Start a conversation</p>
        <h2>Let’s build your<br /><em>property plan.</em></h2>
      </div>
      {submitted ? (
        <div className="submitted"><strong>Thank you.</strong><p>The ISPER team will be in touch shortly.</p></div>
      ) : (
        <form className="contact-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}>
          <label>Name<input required type="text" placeholder="Your name" /></label>
          <label>Email<input required type="email" placeholder="you@email.com" /></label>
          <label>How can we help?
            <select defaultValue="">
              <option value="" disabled>Select a service</option>
              <option>Buy or sell a property</option>
              <option>Renovation or house flipping</option>
              <option>Property management</option>
              <option>Realtor or financial consulting</option>
              <option>General housing needs</option>
            </select>
          </label>
          <button type="submit">Send inquiry <span>→</span></button>
        </form>
      )}
    </section>
  )
}
