import Hero from "../Components/Hero";
import Booking from "../Components/Booking.jsx";
import Destination from "../Components/Destination.jsx";
import Deals from "../Components/Deals.jsx";
import MyTripsPromo from "../Components/MyTripsPromo.jsx";

function Home({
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
  destinations,
  setActiveTab,
  setSearchMessage,
  deals,
  selectDeal,
  loggedInUser,
  openAccount,
  openTrips,
  openRewards,
}) {
  return (
    <>
      <Hero />

      <Booking
        bookingTypes={bookingTypes}
        activeTab={activeTab}
        changeTab={changeTab}
        flightType={flightType}
        changeFlightType={changeFlightType}
        multiCityFlights={multiCityFlights}
        removeFlight={removeFlight}
        updateMultiCityFlight={updateMultiCityFlight}
        getToday={getToday}
        travelers={travelers}
        setTravelers={setTravelers}
        addFlight={addFlight}
        origin={origin}
        setOrigin={setOrigin}
        destination={destination}
        setDestination={setDestination}
        checkIn={checkIn}
        setCheckIn={setCheckIn}
        checkOut={checkOut}
        setCheckOut={setCheckOut}
        handleSearch={handleSearch}
        searchMessage={searchMessage}
        searchResults={searchResults}
        savePlannedTrip={savePlannedTrip}
        loggedInUser={loggedInUser}
      />

      <Destination
        destinations={destinations}
        setDestination={setDestination}
        setActiveTab={setActiveTab}
        setSearchMessage={setSearchMessage}
      />

      <Deals
        deals={deals}
        selectDeal={selectDeal}
        loggedInUser={loggedInUser}
        openAccount={openAccount}
        openRewards={openRewards}
      />

      <MyTripsPromo openTrips={openTrips} />
    </>
  );
}

export default Home;