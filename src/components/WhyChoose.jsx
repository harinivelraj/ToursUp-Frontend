import React from 'react'

export default function WhyChoose(){
  const items = [
    {title:'Holistic Spiritual & Cultural Experience', desc:'A complete pilgrimage experience — ritual, context, and care.'},
    {title:'Transparent & Flexible Pricing', desc:'Clear inclusions, optional add-ons, and flexible booking.'},
    {title:'Experienced Priests & Logistical Support', desc:'Local Gayawal Pandits and on-ground staff for smooth logistics.'},
    {title:'Reliable Online Alternative', desc:'E-Pind Daan for distant devotees with recorded proof of ritual.'},
  ]

  return (
    <div>
      <h3>Why Choose ToursUp Holidays</h3>
      <div style={{marginTop:12, display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:12}}>
        {items.map((it,idx)=>(
          <div key={idx} className="card" style={{display:'flex',gap:12,alignItems:'flex-start'}}>
            <div style={{width:44,height:44,borderRadius:10,background:'linear-gradient(135deg,var(--accent),var(--accent-2))',display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',fontWeight:800}}>
              {idx+1}
            </div>
            <div>
              <div style={{fontWeight:700}}>{it.title}</div>
              <div className="small" style={{marginTop:6}}>{it.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
