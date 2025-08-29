import React from 'react'

export default function Benefits(){
  const items = [
    'Resolves ancestral karmic burdens like Pitra Dosha',
    'Strengthens peace, prosperity, and harmony across generations',
    'Honors generations past and invites blessings into your present life'
  ]

  return (
    <div>
      <h3>Additional Spiritual Benefits</h3>

      <div className="benefits" style={{marginTop:12}}>
        {items.map((it, i)=>(
          <div key={i} className="card">
            <div style={{fontWeight:700, marginBottom:8}}>{it}</div>
            <div className="small">Our ceremonies follow traditional practices to preserve sanctity and authenticity.</div>
          </div>
        ))}
      </div>
    </div>
  )
}
