import React from 'react'

export default function RitualProcess(){
  return (
    <div>
      <h3>The Spiritual Journey — Ritual Process Simplified</h3>
      <p className="small" style={{marginTop:10}}>
        We simplify the ritual steps so you can focus on reverence and intention. All on-site rituals are guided by experienced Gayawal Pandits.
      </p>

      <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:16, marginTop:14}}>
        <div className="card">
          <h4>1. Purification</h4>
          <p className="small">Tonsure (shaving the head) and a holy dip in the Phalgu River—symbolizing humility and readiness for the ritual.</p>
        </div>

        <div className="card">
          <h4>2. Offerings at Vedis</h4>
          <p className="small">Perform Tarpan and Pind Daan at sacred locations such as the Phalgu River banks, Akshayavat, and Vishnupad Temple.</p>
        </div>

        <div className="card">
          <h4>3. Guided Ceremony</h4>
          <p className="small">Gayawal Pandits recite mantras and lead the rites precisely so the ceremony follows scriptural purity and tradition.</p>
        </div>
      </div>
    </div>
  )
}
