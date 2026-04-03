const images = [
  '/images/image1.jpg',
  '/images/image2.jpg',
  '/images/image3.jpg',
  '/images/image4.jpg',
  '/images/image5.jpg',
  '/images/image6.jpg',
  '/images/image7.jpg',
]

function HeroGallery() {
  return (
    <section className="hero-section">
      <div className="hero-intro">
        
        <h1 className="hero-title">Velkommen</h1>
        <p className="hero-text">
          Vår meny er middelhavs inspirert, men med en skandinavisk tvist
        </p>
      </div>

      <div className="desktop-gallery-wrapper">
        <div className="gallery-strip">
          {images.map((img, index) => (
            <div
              key={index}
              className="gallery-item"
              style={{ backgroundImage: `url(${img})` }}
              aria-label={`Galleri bilde ${index + 1}`}
              title={`Bilde ${index + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="mobile-hero">
        <div className="mobile-hero-inner">
          <p className="mobile-kicker">Velkommen til</p>
          <h2 className="mobile-title">Sola Bistro</h2>
        </div>
      </div>
    </section>
  )
}

export default HeroGallery