function Hero() {
  return (
    <section className="hero">
      <div className="overlay">
        <h1>
          Enter a world of <span>Photos</span> & Amazing <span>Awards</span>
        </h1>

        <p>
          SnapX Photography is a professional website template for photo
          contests, categories, users, and awards.
        </p>

        <div className="hero-actions">
          <button>Explore SnapX Contest</button>
          <a>▶ Watch Our Video Now</a>
        </div>

        <div className="featured">
          <img src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429" />
          <div className="feature-card">
            <h3>Walk In The Nature ★★★</h3>
            <p>Contest Winner: Thomas Eddy</p>
            <p>Contest Author: Anthony Soft</p>
            <p>Awards: $8,400 + Canon EOS R1</p>
          </div>
          <img src="https://images.unsplash.com/photo-1500534623283-312aade485b7" />
        </div>
      </div>
    </section>
  );
}

export default Hero;