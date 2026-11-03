
function ExploreDestinations({
  destinations,
  setDestination,
  setActiveTab,
  setSearchMessage,
}) {
  return (
    <section className="content-section" id="explore">
      <div className="section-heading">
        <div>
          <p className="eyebrow">FIND YOUR INSPIRATION</p>
          <h2>A little inspiration for your next escape</h2>
          <p>Discover places that might become part of your story.</p>
        </div>
      </div>

      <div className="destination-grid">
        {destinations.map((place) => (
          <article className="destination-card" key={place.name}>
            <img
              src={place.image}
              alt={`${place.name}, ${place.country}`}
              loading="lazy"
            />

            <div className="destination-card-content">
              <p className="eyebrow">{place.country}</p>
              <h3>{place.name}</h3>
              <p>{place.description}</p>

              <button
                type="button"
                className="text-button"
                onClick={() => {
                  setDestination(place.name);
                  setActiveTab("Hotels");
                  setSearchMessage("");
                  document
                    .getElementById("booking")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Explore destination →
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ExploreDestinations;
