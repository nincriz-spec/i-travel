
function MyTrips({
  saveTrip,
  editingTripId,
  tripDestination,
  setTripDestination,
  tripStartDate,
  setTripStartDate,
  tripEndDate,
  setTripEndDate,
  tripNotes,
  setTripNotes,
  tripSaving,
  cancelTripEdit,
  tripMessage,
  tripsLoading,
  trips,
  editTrip,
  deleteTrip,
  returnHome,
}) {
  return (
    <section className="welcome-section trips-page">
      <p className="eyebrow">YOUR TRAVEL JOURNAL</p>
      <h2>My Trips</h2>
      <p>Keep all your travel plans in one place.</p>

      <form className="account-form trip-form" onSubmit={saveTrip}>
        <h3>{editingTripId ? "Edit your trip" : "Plan a new trip"}</h3>

        <label className="field">
          <span>DESTINATION</span>
          <input
            type="text"
            placeholder="e.g. Kyoto, Japan"
            value={tripDestination}
            onChange={(event) => setTripDestination(event.target.value)}
            maxLength={150}
            required
          />
        </label>

        <div className="trip-date-fields">
          <label className="field">
            <span>START DATE</span>
            <input
              type="date"
              value={tripStartDate}
              onChange={(event) => setTripStartDate(event.target.value)}
            />
          </label>

          <label className="field">
            <span>END DATE</span>
            <input
              type="date"
              value={tripEndDate}
              min={tripStartDate || undefined}
              onChange={(event) => setTripEndDate(event.target.value)}
            />
          </label>
        </div>

        <label className="field">
          <span>NOTES</span>
          <textarea
            placeholder="Places to visit, ideas or travel reminders..."
            value={tripNotes}
            onChange={(event) => setTripNotes(event.target.value)}
            rows={4}
            maxLength={2000}
          />
        </label>

        <button
          className="search-button"
          type="submit"
          disabled={tripSaving}
        >
          {tripSaving
            ? "Saving..."
            : editingTripId
              ? "Update Trip"
              : "Save Trip"}
        </button>

        {editingTripId && (
          <button
            className="login-link"
            type="button"
            onClick={cancelTripEdit}
          >
            Cancel editing
          </button>
        )}
      </form>

      {tripMessage && (
        <p className="status-message" role="status">
          {tripMessage}
        </p>
      )}

      <div className="saved-trips">
        <h3>Your saved destinations</h3>

        {tripsLoading && <p>Loading your trips...</p>}

        {!tripsLoading && trips.length === 0 && (
          <p>No saved trips yet. Add your first destination above.</p>
        )}

        {!tripsLoading &&
          trips.map((trip) => (
            <article className="trip-card" key={trip.id}>
              <div className="trip-card-content">
                <p className="eyebrow">{trip.status || "Planning"}</p>

                <h3>{trip.destination}</h3>

                {(trip.start_date || trip.end_date) && (
                  <p>
                    {trip.start_date || "Date not set"}
                    {" — "}
                    {trip.end_date || "Date not set"}
                  </p>
                )}

                {trip.notes && <p>{trip.notes}</p>}
              </div>

              <div className="trip-card-actions">
                <button
                  className="login-link"
                  type="button"
                  onClick={() => editTrip(trip)}
                >
                  Edit
                </button>

                <button
                  className="login-link"
                  type="button"
                  onClick={() => deleteTrip(trip.id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
      </div>

      <button
        className="login-link"
        type="button"
        onClick={returnHome}
      >
        Back to Home
      </button>
    </section>
  );
}

export default MyTrips;
