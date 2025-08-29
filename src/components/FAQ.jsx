import React from 'react'

export default function FAQ(){
  const faqs = [
    {q:'Why perform Pind Daan specifically at Gaya?', a:'Gaya holds singular scriptural importance — it is believed to offer ancestral liberation across seven generations.'},
    {q:'Is on-site visiting mandatory?', a:'While spiritually ideal, our E-Pind Daan allows authentic rituals performed by priests when travel isn’t possible.'},
    {q:'What’s included in the E-Pind Daan service?', a:'Priests conduct the ritual at multiple sacred sites and provide a complete video with mantras and offerings included.'},
    {q:'How do I prepare for the on-site ritual?', a:'Bring names of ancestors and clean attire; our team assists with tonsure, ritual materials, and logistics.'},
    {q:'How to book?', a:'Visit our website, choose the package, or contact us directly. Early reservation is strongly recommended, especially during Pitru Paksha.'}
  ]

  return (
    <div>
      <h3>FAQ</h3>
      <div style={{marginTop:12}}>
        {faqs.map((f,i)=>(
          <details key={i}>
            <summary>{f.q}</summary>
            <div style={{marginTop:8}} className="small">{f.a}</div>
          </details>
        ))}
      </div>
    </div>
  )
}
