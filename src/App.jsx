import { useState } from "react";
import "./App.css";
import Header from "./Components/Header.jsx";
import Footer from "./Components/Footer.jsx";
import AccountModal from "./Components/AccountModal.jsx";
import MyTrips from "./Components/MyTrips.jsx";
import Home from "./Pages/Home.jsx";
import ProfilePage from "./Pages/ProfilePage.jsx";
import CountryCurrencyPage from "./Pages/CountryCurrencyPage.jsx";
import AccountSettingsPage from "./Pages/AccountSettingsPage.jsx";
import RewardsPointsPage from "./Pages/RewardsPointsPage.jsx";
import InfoPage from "./Pages/InfoPage.jsx";
import useAccount from "./hooks/useAccount.js";
import useTrips from "./hooks/useTrips.js";
import useSearch from "./hooks/useSearch.js";
import { bookingTypes, destinations, deals } from "./data/homeContent.js";

// Pages that need a logged-in user.
const ACCOUNT_PAGES = [
  "profile",
  "countryCurrency",
  "accountSettings",
  "rewards",
  "trips",
];

// App decides which page is showing. The details live in:
//   hooks/useAccount.js  login, profile, password, rewards
//   hooks/useTrips.js    My Trips
//   hooks/useSearch.js   booking search and partner buttons
function App() {
  const [currentView, setCurrentView] = useState("home");

  const account = useAccount({ onLoggedIn: handleLoggedIn });
  const trips = useTrips();
  const search = useSearch({ loggedInUser: account.loggedInUser });

  const { loggedInUser, message, setMessage } = account;

  // If the user is logged out, account pages fall back to home.
  const view =
    loggedInUser || !ACCOUNT_PAGES.includes(currentView)
      ? currentView
      : "home";

  function clearMessages() {
    setMessage("");
    trips.setTripMessage("");
  }

  // Load what an account page needs, then show it.
  async function showAccountPage(page) {
    if (page === "profile" || page === "countryCurrency") {
      const loaded = await account.loadProfile();
      if (!loaded) return;
    }

    if (page === "rewards") {
      account.loadRewards();
    }

    if (page === "trips") {
      trips.cancelTripEdit();
      trips.loadTrips();
    }

    setCurrentView(page);
  }

  // Menu options: ask logged-out visitors to log in first.
  function openPage(page) {
    clearMessages();

    if (!loggedInUser) {
      account.openAccount("Log in", page);
      return;
    }

    showAccountPage(page);
  }

  // After logging in, go to the page the user originally wanted.
  function handleLoggedIn(nextView) {
    if (nextView) {
      showAccountPage(nextView);
    } else {
      setCurrentView("home");
    }
  }

  async function handleLogout() {
    const loggedOut = await account.logout();

    if (loggedOut) {
      trips.clearTrips();
      setCurrentView("home");
    }
  }

  function returnHome() {
    setCurrentView("home");
    clearMessages();
  }

  // Logo click (header and footer): go home and scroll to the top.
  function goHomeTop() {
    returnHome();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Footer page: About Us.
  function openInfoPage(page) {
    setCurrentView(page);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Go home, then scroll to a section (for example "explore").
  function scrollToSection(id) {
    returnHome();
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  }

  // Deal cards: switch the search tab and scroll to the search form.
  function selectDeal(tab) {
    search.changeTab(tab);
    setMessage("");
    setCurrentView("home");

    setTimeout(() => {
      document.getElementById("booking")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 50);
  }

  return (
    <div className="website">
      <Header
        loggedInUser={loggedInUser}
        goHomeTop={goHomeTop}
        goToExplore={() => scrollToSection("explore")}
        goToDealsRewards={() => scrollToSection("deals-rewards")}
        openAccount={account.openAccount}
        openPage={openPage}
        handleLogout={handleLogout}
      />

      {message && view === "home" && (
        <p className="status-message global-message" role="status">
          {message}
        </p>
      )}

      <main>
        {view === "home" && (
          <Home
            {...search}
            bookingTypes={bookingTypes}
            destinations={destinations}
            deals={deals}
            selectDeal={selectDeal}
            loggedInUser={loggedInUser}
            openAccount={account.openAccount}
            openTrips={() => openPage("trips")}
            openRewards={() => openPage("rewards")}
          />
        )}

        {view === "profile" && (
          <ProfilePage
            saveProfile={account.saveProfile}
            profileName={account.profileName}
            setProfileName={account.setProfileName}
            profilePhone={account.profilePhone}
            setProfilePhone={account.setProfilePhone}
            profileEmail={account.profileEmail}
            profileAddress={account.profileAddress}
            setProfileAddress={account.setProfileAddress}
            profileLoading={account.profileLoading}
            returnHome={returnHome}
            message={message}
          />
        )}

        {view === "countryCurrency" && (
          <CountryCurrencyPage
            profileCountry={account.profileCountry}
            setProfileCountry={account.setProfileCountry}
            profileCurrency={account.profileCurrency}
            setProfileCurrency={account.setProfileCurrency}
            savePreferences={account.savePreferences}
            profileLoading={account.profileLoading}
            returnHome={returnHome}
            message={message}
          />
        )}

        {view === "accountSettings" && (
          <AccountSettingsPage
            accountEmail={loggedInUser.email}
            changePassword={account.changePassword}
            returnHome={returnHome}
          />
        )}

        {view === "rewards" && (
          <RewardsPointsPage
            rewardsPoints={account.rewardsPoints}
            rewardsLoading={account.rewardsLoading}
            returnHome={returnHome}
            message={message}
          />
        )}

        {view === "trips" && <MyTrips {...trips} returnHome={returnHome} />}

        {view === "about" && <InfoPage page={view} returnHome={returnHome} />}
      </main>

      <Footer goHomeTop={goHomeTop} openInfoPage={openInfoPage} />

      {/* LOGIN AND SIGN-UP WINDOW */}
      <AccountModal
        accountType={account.accountType}
        closeAccount={account.closeAccount}
        handleAccount={account.handleAccount}
        accountName={account.accountName}
        setAccountName={account.setAccountName}
        accountEmail={account.accountEmail}
        setAccountEmail={account.setAccountEmail}
        accountPassword={account.accountPassword}
        setAccountPassword={account.setAccountPassword}
        accountLoading={account.accountLoading}
        authMessage={account.authMessage}
      />
    </div>
  );
}

export default App;