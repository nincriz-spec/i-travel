import { useState } from "react";
import { supabase } from "../supabase";
import { getCompareLinks } from "../affiliate.js";
import { useAuth } from "../context/AuthContext.jsx";

// The booking search on the home page: the form fields, checking what
// the traveller typed, and the "Compare on" partner buttons.
// Opening a partner saves a planned trip to My Trips (when logged in).

function useSearch() {
  const { user: loggedInUser } = useAuth();
  const [activeTab, setActiveTab] = useState("Hotels");
  const [searchMessage, setSearchMessage] = useState("");
  // Partner buttons shown after a search: { heading, links, trip, tripSaved }
  const [searchResults, setSearchResults] = useState(null);

  const [destination, setDestination] = useState("");
  const [origin, setOrigin] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [travelers, setTravelers] = useState("2");
  const [flightType, setFlightType] = useState("roundTrip");

  const [multiCityFlights, setMultiCityFlights] = useState([
    { origin: "", destination: "", date: "" },
    { origin: "", destination: "", date: "" },
  ]);

  function getToday() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  function changeTab(type) {
    setActiveTab(type);
    setSearchMessage("");
    setSearchResults(null);
  }

  // Show "Compare on" partner buttons for the current search.
  async function showCompareLinks(heading, trip) {
    setSearchMessage("");
    setSearchResults({ heading, links: [], trip, tripSaved: false });

    try {
      const links = await getCompareLinks({
        searchType: activeTab,
        origin,
        destination,
        checkIn,
        checkOut,
        flightType,
        travelers,
      });

      setSearchResults((current) => current && { ...current, links });
    } catch (error) {
      console.error("Unable to build partner links:", error);
      setSearchResults(null);
      setSearchMessage("Unable to load partners right now. Please try again.");
    }
  }

  // When a logged-in traveller opens a partner, save the trip to My Trips
  // as a planned trip (only once per search).
  async function savePlannedTrip(partner) {
    if (!loggedInUser || !searchResults || searchResults.tripSaved) return;

    setSearchResults((current) => current && { ...current, tripSaved: true });

    const { trip } = searchResults;
    const { error } = await supabase.from("trips").insert({
      destination: trip.destination,
      start_date: trip.startDate || null,
      end_date: trip.endDate || null,
      notes: `Planning: ${trip.type} via ${partner}.`,
    });

    if (error) {
      console.error("Unable to save planned trip:", error);
      setSearchResults((current) => current && { ...current, tripSaved: false });
    }
  }

  function changeFlightType(type) {
    setFlightType(type);
    setSearchMessage("");
  }

  function updateMultiCityFlight(index, field, value) {
    const updatedFlights = multiCityFlights.map((flight, i) => {
      if (i === index) {
        return { ...flight, [field]: value };
      }

      return flight;
    });

    setMultiCityFlights(updatedFlights);
    setSearchMessage("");
  }

  function addFlight() {
    if (multiCityFlights.length < 5) {
      setMultiCityFlights([
        ...multiCityFlights,
        { origin: "", destination: "", date: "" },
      ]);
      setSearchMessage("");
    }
  }

  function removeFlight(index) {
    if (multiCityFlights.length > 2) {
      setMultiCityFlights(multiCityFlights.filter((_flight, i) => i !== index));
      setSearchMessage("");
    }
  }

  function handleSearch(event) {
    event.preventDefault();

    if (activeTab === "Flights") {
      if (flightType === "multiCity") {
        for (let i = 0; i < multiCityFlights.length; i++) {
          const flight = multiCityFlights[i];

          if (
            !flight.origin.trim() ||
            !flight.destination.trim() ||
            !flight.date
          ) {
            setSearchMessage("Please complete every flight segment.");
            return;
          }

          if (
            flight.origin.trim().toLowerCase() ===
            flight.destination.trim().toLowerCase()
          ) {
            setSearchMessage(
              "The departure and destination must be different."
            );
            return;
          }

          if (
            flight.date < getToday() ||
            (i > 0 && flight.date < multiCityFlights[i - 1].date)
          ) {
            setSearchMessage(
              "Flight dates must be today or later and follow the correct travel order."
            );
            return;
          }
        }

        // Multi-city: Aviasales lets the traveller add each flight there.
        const lastFlight = multiCityFlights[multiCityFlights.length - 1];
        showCompareLinks("Compare multi-city flights", {
          destination: lastFlight.destination.trim(),
          startDate: multiCityFlights[0].date,
          endDate: lastFlight.date,
          type: "multi-city flights",
        });
        return;
      }

      if (!origin.trim() || !destination.trim() || !checkIn) {
        setSearchMessage(
          "Please enter your departure city, destination and departure date."
        );
        return;
      }

      if (checkIn < getToday()) {
        setSearchMessage("Your departure date cannot be in the past.");
        return;
      }

      if (origin.trim().toLowerCase() === destination.trim().toLowerCase()) {
        setSearchMessage("Your departure and destination must be different.");
        return;
      }

      if (flightType === "roundTrip" && !checkOut) {
        setSearchMessage("Please select your return date.");
        return;
      }

      if (flightType === "roundTrip" && checkOut < checkIn) {
        setSearchMessage(
          "Your return date cannot be before your departure date."
        );
        return;
      }

      showCompareLinks(
        `Compare flights from ${origin.trim()} to ${destination.trim()}`,
        {
          destination: destination.trim(),
          startDate: checkIn,
          endDate: flightType === "roundTrip" ? checkOut : "",
          type: `flights from ${origin.trim()}`,
        }
      );
      return;
    }

    if (!destination.trim()) {
      setSearchMessage("Please enter your destination.");
      return;
    }

    if (checkIn && checkOut && checkOut < checkIn) {
      setSearchMessage("Your end date must be after your starting date.");
      return;
    }

    // Hotels, activities and package tours.
    showCompareLinks(
      `Compare ${activeTab.toLowerCase()} in ${destination.trim()}`,
      {
        destination: destination.trim(),
        startDate: checkIn,
        endDate: checkOut,
        type: activeTab.toLowerCase(),
      }
    );
  }

  return {
    activeTab,
    setActiveTab,
    changeTab,
    searchMessage,
    setSearchMessage,
    searchResults,
    savePlannedTrip,
    destination,
    setDestination,
    origin,
    setOrigin,
    checkIn,
    setCheckIn,
    checkOut,
    setCheckOut,
    travelers,
    setTravelers,
    flightType,
    changeFlightType,
    multiCityFlights,
    updateMultiCityFlight,
    addFlight,
    removeFlight,
    getToday,
    handleSearch,
  };
}

export default useSearch;
