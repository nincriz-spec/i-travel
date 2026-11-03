
function MyTripsPromo({ openTrips }) {
  return (
    <section className="my-trips-promo">
      <div>
        <p className="eyebrow">YOUR TRAVEL JOURNAL</p>
        <h2>Every journey deserves a place in your story.</h2>
        <p>
          Save your dream destinations, organize your travel dates and
          keep your plans together.
        </p>
      </div>

      <button
        className="search-button"
        type="button"
        onClick={openTrips}
      >
        View My Trips
      </button>
    </section>
  );
}

export default MyTripsPromo;
