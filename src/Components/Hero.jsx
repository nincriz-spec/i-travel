// Top of the home page: the aurora photo, the headline and the search box.
function Hero({ children }) {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <p className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</p>

        <h1>
          The world is yours
          <br />
          to discover.
        </h1>

        <p className="hero-description">
          Compare hotels, flights and things to do from trusted partners.
        </p>

        {children}
      </div>
    </section>
  );
}

export default Hero;
