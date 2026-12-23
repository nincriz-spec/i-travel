// Top of the home page: full-screen photo of hot air balloons at sunrise
// that slowly rises and zooms, the headline and the search, which sits at
// the bottom as a glass booking bar.
function Hero({ children }) {
  return (
    <section className="hero" id="home">
      <div className="hero-photo" aria-hidden="true" />
      <div className="hero-overlay" />

      <div className="hero-content">
        <p className="eyebrow hero-rise">YOUR NEXT CHAPTER STARTS HERE</p>

        <h1 className="hero-rise hero-rise-2">
          The world is yours
          <br />
          to discover.
        </h1>

        <p className="hero-description hero-rise hero-rise-3">
          Compare hotels, flights and things to do from trusted partners.
        </p>
      </div>

      <div className="hero-booking hero-rise hero-rise-4">{children}</div>
    </section>
  );
}

export default Hero;
