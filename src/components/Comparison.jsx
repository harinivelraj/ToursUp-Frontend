import React from 'react'

export default function Comparison(){
  return (
    <div>
      <h3>Comparison: On-site vs. E-Pind Daan</h3>
      <table className="table" style={{marginTop:12}}>
        <thead>
          <tr>
            <th>Service Type</th>
            <th>What You Get</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>On-Site Visit</strong></td>
            <td>Traditional ceremony, pilgrimage experience, cultural immersion, lodging & logistics, in-person guidance by Gayawal Pandits.</td>
          </tr>
          <tr>
            <td><strong>E-Pind Daan Online</strong></td>
            <td>Priests perform the ritual on your behalf at sacred spots; you receive a full video recording with mantras and offerings.</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}
