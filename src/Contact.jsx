import React from 'react'

export default function Contact() {
  return (
    <section className="contact" aria-labelledby="contact-heading">
      <h2 id="contact-heading">Contact Me</h2>
      <form className="contact__form">
        <label className="contact__label" htmlFor="contact-name">
          Name
          <input
            id="contact-name"
            type="text"
            name="name"
            placeholder="Your name"
            className="contact__input"
          />
        </label>

        <label className="contact__label" htmlFor="contact-email">
          Email
          <input
            id="contact-email"
            type="email"
            name="email"
            placeholder="you@example.com"
            className="contact__input"
          />
        </label>

        <label className="contact__label" htmlFor="contact-message">
          Message
          <textarea
            id="contact-message"
            name="message"
            placeholder="Write your message here..."
            className="contact__textarea"
            rows="6"
          />
        </label>

        <button type="submit" className="contact__button">
          Send
        </button>
      </form>
    </section>
  )
}
