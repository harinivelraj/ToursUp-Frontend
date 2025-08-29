import {useEffect} from 'react'
import HeroSection from './components/HeroSection'
import AOS from 'aos'
import 'aos/dist/aos.css'
import WhyGaya from './components/WhyGaya'
import RitualProcess from './components/RitualProcess'
import Packages from './components/Packages'
import WhyChoose from './components/WhyChoose'
import Timing from './components/Timing'
import Comparison from './components/Comparison'
import Benefits from './components/Benefits'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

export default function App(){
    useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-in-out',
      offset:250,
    })
  }, [])
  return (
    <>
      <header className="site-header" role="banner">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="ToursUp Holidays" style={{display:'flex',alignItems:'center',textDecoration:'none'}}>
            <img src="/Logo.png" alt="ToursUp Holidays logo" style={{width:80,height:80,objectFit:'contain',marginRight:18}} />
            <div style={{display:'flex',flexDirection:'column',alignItems:'flex-start'}}>
              <h1 style={{margin:0,fontSize:'2.1rem',color:'#222'}}>ToursUp Holidays</h1>
              <div style={{fontSize:14,color:'#555',marginTop:2, fontWeight:500}}>Explore the world with us</div>
            </div>
          </a>

          <nav className="header-nav" role="navigation" aria-label="Main navigation">
            <a href="#why-gaya">Why Gaya</a>
            <a href="#ritual-process">Ritual</a>
            <a href="#packages">Packages</a>
            <a href="#faq">FAQ</a>
            <a href="#final-cta" className="button btn-primary" style={{padding:'8px 12px',fontSize:13, color:"white"}}>Book Now</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <HeroSection />
        <section id="why-gaya" className="section container section-bg-1" style={{display:'flex',alignItems:'center',gap:'32px',flexWrap:'wrap'}} data-aos="fade-up">
        <div style={{flex:'1 1 320px',minWidth:0}}>
          <WhyGaya />
        </div>
        <img 
          src="/images/portrait1.jpg" 
          alt="Pilgrimage moment" 
          style={{
            flex:'0 0 220px',
            width:'220px',
            height:'340px',
            objectFit:'cover',
            borderRadius:'16px',
            boxShadow:'0 4px 24px rgba(0,0,0,0.10)'
          }}
          data-aos="flip-left" data-aos-delay="200"
        />
      </section>

        <section id="ritual-process" className="section container section-bg-2" data-aos="fade-right">
          <RitualProcess />
        </section>

        <section className="section container section-bg-3" style={{textAlign: 'center'}} data-aos="zoom-in">
          <h3 style={{marginBottom: '16px'}}>Our Pilgrimage Experience</h3>
          <video 
            src="/img6.mp4" 
            controls 
            style={{maxWidth: '100%', borderRadius: '12px', boxShadow: '0 4px 24px rgba(0,0,0,0.08)'}}
            poster="/images/slide2.jpg" // Optional: thumbnail before play
          >
            Your browser does not support the video tag.
          </video>
        </section>

        <section id="packages" className="section container section-bg-4" data-aos="fade-up">
          <Packages />
        </section>

        <section className="section container section-bg-1" data-aos="fade-left">
          <WhyChoose />
        </section>

        <section className="section container section-bg-2" data-aos="zoom-in">
          <Timing />
        </section>

        <section className="section container section-bg-3" data-aos="fade-up">
          <Comparison />
        </section>

        <section className="section container section-bg-4" data-aos="fade-right">
          <Benefits />
        </section>

        <section className="section container section-bg-1" style={{display:'flex',alignItems:'center',gap:'32px',flexWrap:'wrap'}} data-aos="zoom-in">
        <img 
          src="/images/portrait2.jpg" 
          alt="Pilgrims testimonial" 
          style={{
            flex:'0 0 220px',
            width:'220px',
            height:'340px',
            objectFit:'cover',
            borderRadius:'16px',
            boxShadow:'0 4px 24px rgba(0,0,0,0.10)'
          }}
          data-aos="flip-left" data-aos-delay="200"
        />
        <div style={{flex:'1 1 320px',minWidth:0}}>
            <Testimonials />
          </div>
        </section>

        <section id="faq" className="section container section-bg-2" data-aos="fade-up">
          <FAQ />
        </section>

        <section id="final-cta" className="section container section-bg-3" data-aos="zoom-in">
          <FinalCTA />
        </section>
      </main>

      <Footer />
    </>
  )
}
