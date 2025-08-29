import React from 'react'
import { Carousel } from 'react-responsive-carousel'
import "react-responsive-carousel/lib/styles/carousel.min.css"

const images = [
  "/images/slide2.jpg",
  "/images/slide3.jpg",
  "/images/slide4.jpg",
  "/images/slide5.jpg",
  "/images/slide7.jpg"
]

export default function HeroSection(){
  return (
    <section className="hero" aria-label="Hero — Pind Daan Pilgrimage" style={{position:'relative',overflow:'hidden'}}>
      <Carousel
        autoPlay
        infiniteLoop
        showThumbs={false}
        showStatus={false}
        interval={4000}
        transitionTime={800}
        swipeable
        emulateTouch
        className="hero-carousel"
      >
        {images.map((src, i) => (
          <div key={i}>
            <img src={src} alt={`Slide ${i+1}`} style={{width:'100%',height:'60vh',objectFit:'cover'}} />
          </div>
        ))}
      </Carousel>
            <div className="hero-overlay" style={{
        position:'absolute',
        top:0,left:0,right:0,bottom:0,
        display:'flex',
        alignItems:'center',
        justifyContent:'flex-start',
        background:'rgba(0,0,0,0.15)', // darker overlay
      }}>
        <div className="hero-content card" style={{
          color:'#fff',
          maxWidth:600,
          marginLeft:'5vw',
          background:'rgba(0,0,0,0.35)',
          borderRadius:18,
          padding:'2.5rem 2.5rem',
          boxShadow:'0 8px 32px 0 rgba(0,0,0,0.25)'
        }}>
          <span className="kicker" style={{
            color:'#ff9e1b',
            background:'#fff',
            padding:'0.3em 1em',
            borderRadius:'2em',
            fontWeight:700,
            letterSpacing:1,
            fontSize:'1.1rem',
            boxShadow:'0 2px 8px rgba(0,0,0,0.07)'
          }}>Sacred Ancestral Offering</span>
          <h2 style={{
            fontSize:'2.7rem',
            fontWeight:800,
            margin:'1.2rem 0 0.7rem 0',
            color:'#fff',
            textShadow:'0 2px 12px rgba(0,0,0,0.35)'
          }}>
            Pind Daan Pilgrimage – Honor Your Ancestors at Gaya’s Sacred Grounds
          </h2>
          <p className="sub" style={{
            fontSize:'1.25rem',
            marginBottom:'1.5rem',
            color:'#f3f3f3',
            textShadow:'0 1px 6px rgba(0,0,0,0.25)'
          }}>
            Experience profound peace and spiritual liberation through our authentic, guided Pind Daan ceremonies during Pitru Paksha 2025 (September 7–21).
          </p>
          <div className="cta-row" style={{marginTop:18,display:'flex',gap:16}}>
            <a href="#packages" className="button btn-outline" aria-label="Explore packages" style={{
              color:'#7c3aed',
              background:'#fff',
              border:'2px solid #7c3aed',
              fontWeight:600,
              borderRadius:8,
              padding:'0.7em 1.5em',
              textDecoration:'none',
              boxShadow:'0 2px 8px rgba(0,0,0,0.07)'
            }}>Explore Packages</a>
            <a href="#final-cta" className="button btn-primary" aria-label="Book ritual now" style={{
              background:'linear-gradient(90deg,#ff9e1b,#ff6b35 90%)',
              color:'#fff',
              fontWeight:700,
              borderRadius:8,
              padding:'0.7em 1.5em',
              textDecoration:'none',
              boxShadow:'0 2px 8px rgba(0,0,0,0.13)'
            }}>Book Now — Secure Your Ritual</a>
          </div>
          <div style={{
            marginTop:18,
            fontSize:13,
            color:'#fff',
            textShadow:'0 1px 6px rgba(0,0,0,0.25)'
          }}>
            <strong>Tip:</strong> For best availability, book early — Pitru Paksha (Sep 7–21, 2025) sees large pilgrim turnout.
          </div>
        </div>
      </div>
    </section>
  )
}
