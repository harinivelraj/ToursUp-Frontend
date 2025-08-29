import React from 'react'

export default function Footer(){
  return (
    <footer className="site-footer">
      <div className="container">
        <div>© {new Date().getFullYear()} ToursUp Holidays — Pind Daan Pilgrimage</div>
        <div className="footer-cta small">We respect tradition. Rituals are performed by authorized Gayawal Pandits. Pricing and inclusions subject to availability.</div>
      </div>
    </footer>
  )
}
