import React from 'react'

export default function Testimonials(){
  const quotes = [
    {text: "Online Pind Daan via Pitradev was seamless. The video gave us real peace and closure.", name: "— R. Khanna"},
    {text: "Visiting Gaya for Shraddha during Pitru Paksha was transformative—authentic, serene, and deeply spiritual.", name: "— A. Sharma"}
  ]

  return (
    <div>
      <h3>Testimonials & Notes</h3>
      <div style={{marginTop:12, display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:12}}>
        {quotes.map((q,idx)=>(
          <div key={idx} className="testimonial card">
            <blockquote style={{margin:0, fontStyle:'italic'}}>"{q.text}"</blockquote>
            <div style={{marginTop:8,fontWeight:700}}>{q.name}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
