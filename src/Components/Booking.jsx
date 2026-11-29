function Booking({
    bookingTypes,
    activeTab,
    changeTab,
    flightType,
    changeFlightType,
    multiCityFlights,
    removeFlight,
    updateMultiCityFlight,
    getToday,
    travelers,
    setTravelers,
    addFlight,
    origin,
    setOrigin,
    destination,
    setDestination,
    checkIn,
    setCheckIn,
    checkOut,
    setCheckOut,
    handleSearch,
    searchMessage,
    searchResults,
    savePlannedTrip,
    loggedInUser,
}) {
    return (
        <section className="booking-section" id="booking">
            <div className="booking-heading">
                <p className="eyebrow">PLAN YOUR NEXT ESCAPE</p>
                <h2>Where will life take you?</h2>
                <p>
                    Find a stay, book a flight, discover experiences or plan your
                    complete getaway.
                </p>
            </div>

            <div className="booking-panel">
                <div className="booking-tabs">
                    {bookingTypes.map((type) => (
                        <button
                            key={type}
                            type="button"
                            className={
                                activeTab === type
                                    ? "booking-tab active"
                                    : "booking-tab"
                            }
                            onClick={() => changeTab(type)}
                        >
                            <span aria-hidden="true">
                                {type === "Hotels" && "⌂"}
                                {type === "Flights" && "✈"}
                                {type === "Activities" && "◇"}
                                {type === "Package Tours" && "♧"}
                            </span>
                            <span>{type}</span>
                        </button>
                    ))}
                </div>

                <form className="search-form" onSubmit={handleSearch}>
                    {activeTab === "Flights" && (
                        <div className="flight-type-options">
                            <label>
                                <input
                                    type="radio"
                                    name="flightType"
                                    value="roundTrip"
                                    checked={flightType === "roundTrip"}
                                    onChange={() => changeFlightType("roundTrip")}
                                />
                                Round Trip
                            </label>

                            <label>
                                <input
                                    type="radio"
                                    name="flightType"
                                    value="oneWay"
                                    checked={flightType === "oneWay"}
                                    onChange={() => changeFlightType("oneWay")}
                                />
                                One Way
                            </label>

                            <label>
                                <input
                                    type="radio"
                                    name="flightType"
                                    value="multiCity"
                                    checked={flightType === "multiCity"}
                                    onChange={() => changeFlightType("multiCity")}
                                />
                                Multi-City
                            </label>
                        </div>
                    )}

                    {activeTab === "Flights" && flightType === "multiCity" ? (
                        <div className="multi-city-form">
                            <div className="multi-city-heading">
                                <div>
                                    <p className="eyebrow">YOUR JOURNEY</p>
                                    <h3>Plan each flight</h3>
                                </div>

                                <span className="multi-city-count">
                                    {multiCityFlights.length} flight segments
                                </span>
                            </div>

                            {multiCityFlights.map((flight, index) => (
                                <div className="multi-city-row" key={index}>
                                    <div className="multi-city-row-heading">
                                        <span className="flight-number">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        <strong>
                                            {index === 0
                                                ? "First departure"
                                                : "Next destination"}
                                        </strong>

                                        {multiCityFlights.length > 2 && (
                                            <button
                                                type="button"
                                                className="remove-flight-button"
                                                onClick={() => removeFlight(index)}
                                            >
                                                Remove
                                            </button>
                                        )}
                                    </div>

                                    <div className="multi-city-fields">
                                        <label className="field">
                                            <span>FROM</span>
                                            <input
                                                type="text"
                                                placeholder="Departure city"
                                                value={flight.origin}
                                                onChange={(event) =>
                                                    updateMultiCityFlight(
                                                        index,
                                                        "origin",
                                                        event.target.value
                                                    )
                                                }
                                                required
                                            />
                                        </label>

                                        <label className="field">
                                            <span>FLY TO</span>
                                            <input
                                                type="text"
                                                placeholder="Arrival city"
                                                value={flight.destination}
                                                onChange={(event) =>
                                                    updateMultiCityFlight(
                                                        index,
                                                        "destination",
                                                        event.target.value
                                                    )
                                                }
                                                required
                                            />
                                        </label>

                                        <label className="field">
                                            <span>DEPARTURE DATE</span>
                                            <input
                                                type="date"
                                                value={flight.date}
                                                min={
                                                    index === 0
                                                        ? getToday()
                                                        : multiCityFlights[index - 1].date ||
                                                        getToday()
                                                }
                                                onChange={(event) =>
                                                    updateMultiCityFlight(
                                                        index,
                                                        "date",
                                                        event.target.value
                                                    )
                                                }
                                                required
                                            />
                                        </label>
                                    </div>
                                </div>
                            ))}

                            {multiCityFlights.length < 5 && (
                                <button
                                    type="button"
                                    className="add-flight-button"
                                    onClick={addFlight}
                                >
                                    + Add another flight
                                </button>
                            )}

                            <div className="multi-city-bottom">
                                <label className="field traveler-field">
                                    <span>TRAVELERS</span>
                                    <select
                                        value={travelers}
                                        onChange={(event) =>
                                            setTravelers(event.target.value)
                                        }
                                    >
                                        <option value="1">1 person</option>
                                        <option value="2">2 people</option>
                                        <option value="3">3 people</option>
                                        <option value="4">4 people</option>
                                        <option value="5">5+ people</option>
                                    </select>
                                </label>

                                <button className="search-button" type="submit">
                                    Search flights
                                </button>
                            </div>
                        </div>
                    ) : (
                        <>
                            {activeTab === "Flights" && (
                                <label className="field">
                                    <span>FROM</span>
                                    <input
                                        type="text"
                                        placeholder="Departure city"
                                        value={origin}
                                        onChange={(event) => setOrigin(event.target.value)}
                                        required
                                    />
                                </label>
                            )}

                            <label className="field destination-field">
                                <span>
                                    {activeTab === "Flights" ? "FLYING TO" : "DESTINATION"}
                                </span>

                                <input
                                    type="text"
                                    placeholder={
                                        activeTab === "Hotels"
                                            ? "Where do you want to stay?"
                                            : activeTab === "Flights"
                                                ? "Arrival city"
                                                : activeTab === "Activities"
                                                    ? "Where do you want to explore?"
                                                    : "Where would you like to go?"
                                    }
                                    value={destination}
                                    onChange={(event) =>
                                        setDestination(event.target.value)
                                    }
                                    required
                                />
                            </label>

                            <label className="field">
                                <span>
                                    {activeTab === "Flights"
                                        ? "DEPARTURE"
                                        : activeTab === "Hotels"
                                            ? "CHECK-IN"
                                            : "START DATE"}
                                </span>

                                <input
                                    type="date"
                                    value={checkIn}
                                    min={activeTab === "Flights" ? getToday() : undefined}
                                    onChange={(event) => setCheckIn(event.target.value)}
                                />
                            </label>

                            {(activeTab !== "Flights" ||
                                flightType === "roundTrip") && (
                                    <label className="field">
                                        <span>
                                            {activeTab === "Hotels"
                                                ? "CHECK-OUT"
                                                : activeTab === "Flights"
                                                    ? "RETURN"
                                                    : "END DATE"}
                                        </span>

                                        <input
                                            type="date"
                                            value={checkOut}
                                            min={checkIn || undefined}
                                            onChange={(event) =>
                                                setCheckOut(event.target.value)
                                            }
                                        />
                                    </label>
                                )}

                            <label className="field traveler-field">
                                <span>
                                    {activeTab === "Hotels" ? "GUESTS" : "TRAVELERS"}
                                </span>

                                <select
                                    value={travelers}
                                    onChange={(event) => setTravelers(event.target.value)}
                                >
                                    <option value="1">1 person</option>
                                    <option value="2">2 people</option>
                                    <option value="3">3 people</option>
                                    <option value="4">4 people</option>
                                    <option value="5">5+ people</option>
                                </select>
                            </label>

                            <button className="search-button" type="submit">
                                Search
                            </button>
                        </>
                    )}
                </form>

                {searchMessage && (
                    <p className="status-message" role="status">
                        {searchMessage}
                    </p>
                )}

                {searchResults && (
                    <div className="compare-panel" role="status">
                        <p className="compare-heading">{searchResults.heading}</p>

                        {searchResults.links.length === 0 ? (
                            <p className="compare-note">Finding the best partners…</p>
                        ) : (
                            <div className="compare-buttons">
                                {searchResults.links.map((link) => (
                                    <a
                                        key={link.partner}
                                        className="compare-button"
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer sponsored"
                                        onClick={() => savePlannedTrip(link.partner)}
                                    >
                                        <span>{link.partner}</span>
                                        <span aria-hidden="true">↗</span>
                                    </a>
                                ))}
                            </div>
                        )}

                        <p className="compare-note">
                            {!loggedInUser
                                ? "Log in to save this trip to My Trips automatically."
                                : searchResults.tripSaved
                                    ? "Saved to My Trips as a planned trip."
                                    : "Opening a partner saves this trip to My Trips."}
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
}

export default Booking;