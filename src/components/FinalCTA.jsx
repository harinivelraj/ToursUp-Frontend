import React from 'react'

export default function FinalCTA(){
  const email = 'hello@toursupholidays.com'
  const mailto = `mailto:${email}?subject=Pind%20Daan%20Booking&body=Hello%20ToursUp%2C%0A%0AI%20would%20like%20to%20book%20a%20Pind%20Daan%20package.%20Please%20contact%20me%20with%20details.%0A%0ARegards%2C`
  return (
    <div style={{textAlign:'center'}}>
      <div className="card" style={{padding:'28px'}}>
        <h2 style={{margin:0}}>Honor Your Ancestors with Reverence & Peace</h2>
        <p className="small" style={{marginTop:10}}>Whether you can visit in person or prefer a devout online ceremony, our Pind Daan offerings are crafted for sincerity, ease, and spiritual depth.</p>

        <div style={{marginTop:18,display:'flex',gap:12,justifyContent:'center',flexWrap:'wrap'}}>
          <a className="button btn-outline" href="#packages">Explore Sacred Packages</a>
          <a className="button btn-primary" href={mailto}>Complete Ritual Booking</a>
        </div>

        <div style={{marginTop:12,color:'#6b6b6b'}} className="small">
          <div>Email: <a href={`mailto:${email}`}>{email}</a></div>
          <div style={{marginTop:6}}>Phone: +91-9876543210</div>
        </div>
      </div>
    </div>
  )
}
