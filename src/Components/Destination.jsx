// "Your Next Escape Awaits": postcard cards that fill in the search when clicked.
function Destination({ destinations, setDestination, setActiveTab, setSearchMessage }) {
  function pick(place) {
    setDestination(place.name);
    setActiveTab("Hotels");
    setSearchMessage("");
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="content-section popular-section" id="explore">
      <div className="section-heading">
        <div>
          <p className="eyebrow">POPULAR DESTINATIONS</p>
          <h2>Your Next Escape Awaits</h2>
          <p>Pick a postcard and we'll add it to your search.</p>
        </div>
      </div>

      <div className="postcard-list">
        {destinations.map((place) => (
          <button
            type="button"
            className="postcard"
            key={place.name}
            onClick={() => pick(place)}
          >
            <span className="postcard-photo">
              <img src={place.image} alt={place.name} loading="lazy" />
              <span className="postcard-stamp">{place.country}</span>
            </span>

            <span className="postcard-name">{place.name}</span>
            <span className="postcard-vibe">{place.vibe}</span>
            <span className="postcard-cta">Search stays →</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default Destination;
