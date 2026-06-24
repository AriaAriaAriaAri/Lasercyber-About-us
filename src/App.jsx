import { useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  const pageRef = useRef(null)
  const [showCeoModal, setShowCeoModal] = useState(false)
  const [showCtoModal, setShowCtoModal] = useState(false)

  useEffect(() => {
    document.body.style.overflow = (showCeoModal || showCtoModal) ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [showCeoModal, showCtoModal])

  useEffect(() => {
    const MOBILE_BP = 768
    const handleResize = () => {
      const page = pageRef.current
      if (!page) return
      const vw = document.documentElement.clientWidth
      if (vw <= MOBILE_BP) {
        page.style.width = '100%'
        page.style.zoom = '1'
        document.documentElement.classList.add('is-mobile')
      } else {
        document.documentElement.classList.remove('is-mobile')
        if (vw < 1920) {
          page.style.width = '1920px'
          page.style.zoom = vw / 1920
        } else {
          page.style.width = '100%'
          page.style.zoom = '1'
        }
      }
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const els = pageRef.current?.querySelectorAll('.fade-in')
    if (!els?.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="about-page" ref={pageRef}>
      {/* Section 1: Hero */}
      <section className="hero-section">
        <img className="hero-bg" src="/images/hero-bg.png" alt="" />
        <nav className="navbar fade-in">
          <img className="navbar-logo" src="/images/logo.svg" alt="LaserCyber" />
          <div className="navbar-links">
            <a>Home Page</a>
            <a>Products</a>
            <a>Explore</a>
            <a>About Us</a>
            <a>Support</a>
          </div>
          <div className="navbar-social">
            <img src="/images/social-icon-1.svg" alt="" />
            <img src="/images/social-icon-2.svg" alt="" />
            <img src="/images/social-icon-3.svg" alt="" />
          </div>
          <img className="navbar-hamburger" src="/images/hamburger.svg" alt="Menu" />
        </nav>
        <div className="hero-title fade-in" style={{ transitionDelay: '0.2s' }}>
          <p>About</p>
          <p>LaserCyber</p>
        </div>
      </section>

      {/* Section 2: Who We Are */}
      <section className="who-section">
        <img className="who-section-bg" src="/images/who-we-are-bg.png" alt="" />
        <div className="who-content">
          <h2 className="gradient-heading fade-in">Who We are</h2>
          <div className="who-text gradient-body fade-in" style={{ transitionDelay: '0.15s' }}>
            <p>Founded in 2025 in Shenzhen, LaserCyber is built by tech geeks driven to "democratize technology." We break down the cost barriers of professional machinery, making high-end laser tech intuitive and accessible for desktop creators.</p>
            <p style={{ marginTop: 0 }}>Our team from Alibaba and Han's Laser merges agile software with robust manufacturing. This proven synergy has already delivered a milestone $5 million single-campaign launch on Kickstarter, earning the deep trust of global tech enthusiasts and creators.</p>
          </div>
        </div>
      </section>

      {/* Section 3: Our Leadership - CEO */}
      <section className="leadership-section">
        <h2 className="leadership-title gradient-heading fade-in">Our leadership</h2>
        <div className="leader-row">
          <div className="leader-image-wrapper fade-in" style={{ transitionDelay: '0.15s' }}>
            <img className="leader-photo-ceo" src="/images/ceo.png" alt="CEO" />
            <div className="leader-gradient" />
          </div>
          <div className="leader-info fade-in" style={{ transitionDelay: '0.3s' }}>
            <div className="leader-info-inner">
              <h3 className="leader-name">LEO LIU</h3>
              <span className="leader-title-badge">Lasercyber CEO</span>
              <p className="leader-desc">A visionary laser technology entrepreneur seamlessly blending top-tier technical acumen with proven commercial execution.</p>
            </div>
            <span className="leader-more" onClick={() => setShowCeoModal(true)}>View More →</span>
          </div>
        </div>
      </section>

      {/* Section 4: Leadership - CTO */}
      <section className="cto-section">
        <div className="cto-row">
          <div className="leader-info fade-in">
            <div className="leader-info-inner">
              <h3 className="leader-name">Dr. KOU</h3>
              <span className="leader-title-badge">Lasercyber  CTO</span>
              <p className="leader-desc">15-Year Veteran in Laser R&D Management | Pioneer in Hardware, Software & AI Convergence</p>
            </div>
            <span className="leader-more" onClick={() => setShowCtoModal(true)}>View More →</span>
          </div>
          <div className="leader-image-wrapper fade-in" style={{ transitionDelay: '0.15s' }}>
            <img className="leader-photo-cto" src="/images/cto.png" alt="CTO" />
            <div className="leader-gradient" />
          </div>
        </div>
      </section>

      {/* Section 5: What Can We Do */}
      <section className="whatwedo-section">
        <div className="whatwedo-header fade-in">
          <h2 className="gradient-heading">What can we do</h2>
          <p className="gradient-body">LaserCyber covers all your metal needs from casual DIY to commercial business. No learning curve required—enjoy professional, workshop-grade results from your very first weld.</p>
        </div>
        <div className="product-grid">
          {/* Row 1: Full width */}
          <div className="product-card-full fade-in" style={{ transitionDelay: '0.1s' }}>
            <img className="product-image" src="/images/aluminum-fireplace.png" alt="Aluminum Fireplace" />
            <div className="product-overlay" />
            <span className="product-label">Aluminum Fireplace</span>
          </div>

          {/* Row 2: Small + Wide */}
          <div className="product-row fade-in" style={{ transitionDelay: '0.2s' }}>
            <div className="product-card-small">
              <img className="product-bg" src="/images/crafts-bg.png" alt="" />
              <img
                className="product-item-img"
                src="/images/aluminum-crafts.png"
                alt="Aluminum Crafts"
                style={{
                  left: 'calc(50% - 0.5px)',
                  top: -17,
                  width: 429,
                  height: 429,
                  transform: 'translateX(-50%)',
                  objectFit: 'cover',
                }}
              />
              <span className="product-label">Aluminum Crafts</span>
            </div>
            <div className="product-card-wide">
              <img
                className="product-image-wide"
                src="/images/metal-sculpture.png"
                alt="Metal Sculpture"
                style={{
                  width: 862,
                  height: 490,
                  objectFit: 'cover',
                }}
              />
              <div className="product-overlay-wide" />
              <span className="product-label">Aluminum Fireplace</span>
            </div>
          </div>

          {/* Row 3: Wide + Small */}
          <div className="product-row fade-in" style={{ transitionDelay: '0.3s' }}>
            <div className="product-card-wide-fire">
              <img
                src="/images/fire-pit.png"
                alt="Fire Pit"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: 792,
                  height: 450,
                  objectFit: 'cover',
                }}
              />
              <div className="product-overlay-wide" />
              <span className="product-label">Fire Pit</span>
            </div>
            <div className="product-card-small">
              <img className="product-bg" src="/images/crafts-bg.png" alt="" />
              <img
                className="product-item-img"
                src="/images/copper-clock.png"
                alt="Copper Clock"
                style={{
                  left: 'calc(50% - 1px)',
                  top: 38,
                  width: 310,
                  height: 310,
                  transform: 'translateX(-50%)',
                  objectFit: 'cover',
                }}
              />
              <span className="product-label">Copper Clock</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Our Vision */}
      <section className="vision-section">
        <div className="vision-bg-wrapper">
          <img className="vision-bg-image" src="/images/vision-bg.png" alt="" />
          <div className="vision-bg-gradient" />
        </div>
        <div className="vision-content">
          <h2 className="gradient-heading fade-in">Our Vision</h2>
          <div className="vision-text gradient-body fade-in" style={{ transitionDelay: '0.15s' }}>
            <p>Technology shouldn't be cold and clinical—it should ignite inspiration. At LaserCyber, we put this "superpower" directly into the hands of every creator.</p>
            <div className="spacer" />
            <p>We have engineered industrial-grade laser precision and full-stack intelligent algorithms right onto your desktop. This is not a scaled-down machine, but a complete reimagining of technology—preserving raw industrial reliability while delivering a frictionless, intuitive user experience.</p>
            <div className="spacer" />
            <p>We ensure your boundless imagination is never bottlenecked by infrastructure, empowering your wildest concepts to materialize with unprecedented efficiency. This is how we redefine what's next.</p>
          </div>
        </div>
      </section>

      {/* Section 7: Why LaserCyber Innovate */}
      <section className="innovate-section">
        <div className="innovate-header">
          <h2 className="gradient-heading fade-in">Why laserCyber innovate</h2>
          <div className="innovate-text gradient-body fade-in" style={{ transitionDelay: '0.15s' }}>
            <p>Our positioning is clear: The Desktop Intelligent Laser Factory.</p>
            <div className="spacer" />
            <p>We believe that the true essence of innovation lies in eliminating the barriers between imagination and reality. We exist to solve the fundamental friction points that makers face: industry-grade power is often too complex, while consumer-grade tools often lack the precision for real-world impact.</p>
            <div className="spacer" />
            <p>At this stage, our innovation is driven by the commitment to overcome these legacy constraints:</p>
            <div className="spacer" />
            <ul>
              <li><span>Empowering via Intelligence: We have integrated proprietary welding guns and AI-driven camera systems, transitioning desktop tools into truly intelligent applications that anticipate the user's intent.</span></li>
              <li><span>Human-Centric Performance: By refining optical paths and optimizing laser structures, we have achieved a 30% boost in thermal dissipation and reduced operational noise, ensuring the tool works for you, not against you.</span></li>
              <li><span>Engineering for Accessibility: From conquering the welding of highly reflective metals like brass to the design of compact, integrated wire-feeding systems, we are determined to make industrial-grade capabilities accessible to every creator.</span></li>
            </ul>
          </div>
        </div>

        <div className="innovate-gallery">
          <div className="innovate-gallery-row fade-in" style={{ transitionDelay: '0.1s' }}>
            <div className="gallery-item gallery-item-large">
              <img src="/images/innovate-1.png" alt="" style={{ bottom: 0, left: 0, width: 600, height: 450 }} />
            </div>
            <div className="gallery-item gallery-item-small">
              <img src="/images/innovate-2.png" alt="" style={{ top: 0, left: 0, width: '100%', height: '100%' }} />
            </div>
            <div className="gallery-item gallery-item-small">
              <img src="/images/innovate-3.png" alt="" style={{ top: 0, left: -105, width: 393, height: 294 }} />
            </div>
          </div>
          <div className="innovate-gallery-row fade-in" style={{ transitionDelay: '0.25s' }}>
            <div className="gallery-item gallery-item-small">
              <img src="/images/innovate-4.png" alt="" style={{ top: 0, left: 0, width: '100%', height: '100%' }} />
            </div>
            <div className="gallery-item gallery-item-small">
              <img src="/images/innovate-5.png" alt="" style={{ top: 0, left: -100, width: 450, height: 337 }} />
            </div>
            <div className="gallery-item gallery-item-large">
              <img src="/images/innovate-6.png" alt="" style={{ bottom: 0, right: 0, width: 676, height: 294 }} />
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Global Reliability */}
      <section className="global-section">
        <div className="global-content fade-in">
          <div className="global-content-inner">
            <h2 className="gradient-heading">Global Reliability Localized Support</h2>
            <p className="global-desc">Our service centers across North America and Europe are dedicated to providing fast, reliable, and localized support for your machinery.</p>
            <div className="service-locations">
              <div className="service-item">
                <div className="service-item-header">
                  <img src="/images/location-pin.svg" alt="" />
                  <span className="service-title">North America HQ & Service Center</span>
                </div>
                <div className="service-details">
                  <p>Services: NA Headquarters, Spare Parts & After-Sales Repair</p>
                  <p>Address: Suite L16 4440 Round Lake Rd W, Arden Hills, MN 55112</p>
                </div>
              </div>
              <div className="service-item">
                <div className="service-item-header">
                  <img src="/images/location-pin.svg" alt="" />
                  <span className="service-title">EU Hub & Central Parts Depot</span>
                </div>
                <div className="service-details">
                  <p>Services: Central Spare Parts & Repair for EU, Southern Europe & North Africa</p>
                  <p>Address: Via Alessandro Volta 48, 36057 Nogarazza, Arcugnano (VI), Italy</p>
                </div>
              </div>
              <div className="service-item">
                <div className="service-item-header">
                  <img src="/images/location-pin.svg" alt="" />
                  <span className="service-title">US East Fulfillment Hub</span>
                </div>
                <div className="service-details">
                  <p>Services: Bulk Warehouse 2 & 3 (Inventory Fulfillment)</p>
                  <p>Address: MPR_NJ_US 1001 W Middlesex Ave, Port Reading, NJ 07064</p>
                </div>
              </div>
              <div className="service-item">
                <div className="service-item-header">
                  <img src="/images/location-pin.svg" alt="" />
                  <span className="service-title">US West Fulfillment Hub</span>
                </div>
                <div className="service-details">
                  <p>Services: Bulk Warehouse 13052 (Inventory Fulfillment)</p>
                  <p>Address: 13052 Jurupa Ave, Fontana, CA 92337</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="map-wrapper fade-in" style={{ transitionDelay: '0.2s' }}>
          <img className="map-image" src="/images/world-map.png" alt="World Map" />
          <img className="map-marker map-marker-1" src="/images/map-marker.svg" alt="" />
          <img className="map-marker map-marker-2" src="/images/map-marker.svg" alt="" />
          <img className="map-marker map-marker-3" src="/images/map-marker.svg" alt="" />
          <img className="map-marker map-marker-4" src="/images/map-marker.svg" alt="" />
        </div>
      </section>

      {/* Section 9: Footer Logo */}
      <section className="footer-section">
        <div className="footer-bg-layer">
          <img src="/images/footer-bg.png" alt="" />
        </div>
        <div className="footer-gradient-layer" />
        <img className="footer-logo-svg fade-in" src="/images/laser-cyber-logo-v2.svg" alt="LASER CYBER" />
      </section>

      {/* CEO Modal */}
      {showCeoModal && (
        <div className="modal-overlay" onClick={() => setShowCeoModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowCeoModal(false)}>
              <img src="/images/close-icon.svg" alt="Close" />
            </button>
            <div className="modal-body">
              <div className="modal-photo-wrapper">
                <img className="modal-photo modal-photo-ceo" src="/images/ceo.png" alt="LEO LIU" />
                <div className="modal-photo-gradient" />
              </div>
              <div className="modal-content">
                <div className="modal-header">
                  <h3 className="modal-name">LEO LIU</h3>
                  <span className="modal-badge">Lasercyber CEO</span>
                  <p className="modal-desc">A visionary laser technology entrepreneur seamlessly blending top-tier technical acumen with proven commercial execution.</p>
                </div>
                <div className="modal-details">
                  <div className="modal-detail-item">
                    <h4>Smart Productization Expert</h4>
                    <p>Alumnus of Shanghai Jiao Tong University (Physics/Science). Former leader at XlaserLab, where he pioneered the core software/hardware architecture for handheld laser welders, adapting complex industrial laser tech for everyday consumers.</p>
                  </div>
                  <div className="modal-detail-item">
                    <h4>Crowdfunding & Marketing Powerhouse</h4>
                    <p>A proven track record of launching global tech blockbusters. He led XlaserLab to secure over $5 million on Kickstarter, transforming a B2B industrial tool into a beloved global consumer brand.</p>
                  </div>
                  <div className="modal-detail-item">
                    <h4>Internet Heritage & Agile Strategy</h4>
                    <p>7 years of expertise in digital advertising and algorithms, including tenure as Senior BD Director at Yimei Group (acquired by Alibaba). He brings data-driven internet thinking to traditional manufacturing, turning standalone tools into intelligent terminals.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTO Modal */}
      {showCtoModal && (
        <div className="modal-overlay" onClick={() => setShowCtoModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowCtoModal(false)}>
              <img src="/images/close-icon.svg" alt="Close" />
            </button>
            <div className="modal-body">
              <div className="modal-photo-wrapper">
                <img className="modal-photo modal-photo-cto" src="/images/cto.png" alt="Dr. KOU" />
                <div className="modal-photo-gradient" />
              </div>
              <div className="modal-content">
                <div className="modal-header">
                  <h3 className="modal-name">Dr. KOU</h3>
                  <span className="modal-badge">Lasercyber  CTO</span>
                  <p className="modal-desc">15-Year Veteran in Laser R&D Management | Pioneer in Hardware, Software & AI Convergence</p>
                </div>
                <div className="modal-details">
                  <div className="modal-detail-item">
                    <h4>Full-Stack Technical Moat</h4>
                    <p>Over 15 years of deep R&D experience—encompassing 6 years in control algorithms and 11 years in hardware optics—commanding complete mastery from low-level code to full-system architecture.</p>
                  </div>
                  <div className="modal-detail-item">
                    <h4>AI & Smart Control Innovator</h4>
                    <p>Former R&D Leader at XlaserLab. He pioneered the integration of AI computer vision and deep learning into desktop tools, enabling autonomous material recognition and real-time seam tracking.</p>
                  </div>
                  <div className="modal-detail-item">
                    <h4>Industrial-Grade Expertise</h4>
                    <p>Former Chief Engineer of Cutting Division and R&D Director at Han's Laser. He brings unparalleled expertise in optical path optimization and thermal management, solving stability hurdles for high-power systems.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
