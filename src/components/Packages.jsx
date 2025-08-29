import React from 'react'

export default function Packages(){
  return (
    <div>
      <h3>Our Tour Packages</h3>
      <p className="small" style={{marginTop:10}}>Choose what suits you — on-site pilgrimage experiences or authentic e-Pind Daan performed at sacred spots for distant devotees.</p>

      <div className="pack-grid" style={{marginTop:18}}>
        <div className="card">
          <h4>On-site Ritual Tours</h4>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center', marginTop:8}}>
            <div>
              <div className="price">₹13,450</div>
              <div className="price-sub">Starting price — budget to mid-level lodging</div>
            </div>
            <div style={{textAlign:'right'}}>
              <div style={{fontSize:13,color:'#6b6b6b'}}>Includes lodging, logistics & visits to:</div>
              <div style={{marginTop:6,fontWeight:700}}>Gaya • Punpun • Nalanda • Rajgir</div>
            </div>
          </div>

          <ul className="features">
            <li>Guided Pind Daan by Gayawal Pandits</li>
            <li>Assistance with tonsure, offerings & local transport</li>
            <li>Accommodation (budget–mid range options)</li>
            <li>Local cultural visits included</li>
          </ul>

          <div style={{marginTop:6}}>
            <a href="#final-cta" className="button btn-primary">Book On-site Ritual</a>
          </div>
        </div>

        <div className="card">
          <h4>E-Pind Daan (Online Ritual)</h4>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center', marginTop:8}}>
            <div>
              <div className="price">₹23,000</div>
              <div className="price-sub">Priests perform the ritual at key sacred sites; digital video provided</div>
            </div>
            <div style={{textAlign:'right'}}>
              <div style={{fontSize:13,color:'#6b6b6b'}}>Perfect when travel isn’t possible</div>
            </div>
          </div>

          <ul className="features">
            <li>Complete ritual performed by experienced priests</li>
            <li>Ritual recorded on video — includes mantras & offerings</li>
            <li>Performed at multiple sacred spots in Gaya</li>
            <li>Certificate of performance and recording delivered</li>
          </ul>

          <div style={{marginTop:6}}>
            <a href="#final-cta" className="button btn-primary">Book E-Pind Daan</a>
          </div>
        </div>
      </div>
    </div>
  )
}
