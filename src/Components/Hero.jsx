
function Hero() {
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
          Stay somewhere beautiful. Go somewhere unforgettable.
        </p>

        <button
          className="hero-button"
          type="button"
          onClick={() =>
            document.getElementById("booking")?.scrollIntoView({
              behavior: "smooth",
            })
          }
        >
          Plan your next escape
        </button>
      </div>
    </section>
  );
}

export default Hero;
