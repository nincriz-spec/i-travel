import Hero from "../Components/Hero";
import Booking from "../Components/Booking.jsx";
import Destination from "../Components/Destination.jsx";
import Deals from "../Components/Deals.jsx";
import PromoCodes from "../Components/PromoCodes.jsx";
import MemberCards from "../Components/MemberCards.jsx";
import MemoirsPromo from "../Components/MemoirsPromo.jsx";
import BoardingPass from "../Components/BoardingPass.jsx";
import { Link } from "wouter";
import { useAuth } from "../context/AuthContext.jsx";
import useSearch from "../hooks/useSearch.js";
import { bookingTypes, destinations, deals } from "../data/homeContent.js";

function Home() {
  const { user: loggedInUser, flashMessage, openAccount, openProtected } =
    useAuth();
  const search = useSearch();

  // Deal cards: switch the search tab and scroll to the search form.
  function selectDeal(tab) {
    search.changeTab(tab);

    setTimeout(() => {
      document.getElementById("booking")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 50);
  }

  return (
    <>
      {flashMessage && (
        <p className="status-message global-message" role="status">
          {flashMessage}
        </p>
      )}

      <Hero>
        <Booking
          bookingTypes={bookingTypes}
          activeTab={search.activeTab}
          changeTab={search.changeTab}
          flightType={search.flightType}
          changeFlightType={search.changeFlightType}
          multiCityFlights={search.multiCityFlights}
          removeFlight={search.removeFlight}
          updateMultiCityFlight={search.updateMultiCityFlight}
          getToday={search.getToday}
          travelers={search.travelers}
          setTravelers={search.setTravelers}
          addFlight={search.addFlight}
          origin={search.origin}
          setOrigin={search.setOrigin}
          destination={search.destination}
          setDestination={search.setDestination}
          checkIn={search.checkIn}
          setCheckIn={search.setCheckIn}
          checkOut={search.checkOut}
          setCheckOut={search.setCheckOut}
          handleSearch={search.handleSearch}
          searchMessage={search.searchMessage}
          searchResults={search.searchResults}
          savePlannedTrip={search.savePlannedTrip}
          loggedInUser={loggedInUser}
        />

        {loggedInUser && (
          <p className="invite-strip">
            <span>🤝 Invite friends and earn ₱20 cash for every friend who joins.</span>
            <Link href="/rewards">See details in My Rewards →</Link>
          </p>
        )}
      </Hero>

      <BoardingPass />

      <Destination
        destinations={destinations}
        setDestination={search.setDestination}
        setActiveTab={search.changeTab}
        setSearchMessage={search.setSearchMessage}
      />

      <Deals deals={deals} selectDeal={selectDeal} />

      <MemoirsPromo />

      <PromoCodes />

      <MemberCards
        loggedInUser={loggedInUser}
        openTrips={() => openProtected("/trips")}
        openRewards={() => openProtected("/rewards")}
        openAccount={openAccount}
      />
    </>
  );
}

export default Home;
