import { useEffect, useState } from "react";
import "./App.css";
import { supabase } from "./supabase";
import Home from "./Pages/Home.jsx";
import ProfilePage from "./Pages/ProfilePage.jsx";
import MyTrips from "./Components/MyTrips.jsx";
import Introduction from "./Components/Introduction.jsx";
import MyTripsPromo from "./Components/MyTripsPromo.jsx";
import Footer from "./Components/Footer.jsx";
import AccountModal from "./Components/AccountModal.jsx";
import CountryCurrencyPage from "./Pages/CountryCurrencyPage.jsx";
import PaymentMethodsPage from "./Pages/PaymentMethodsPage.jsx";
import AccountSettingsPage from "./Pages/AccountSettingsPage.jsx";
import RewardsPointsPage from "./Pages/RewardsPointsPage.jsx";


const bookingTypes = ["Hotels", "Flights", "Activities", "Package Tours"];

const destinations = [
  {
    name: "Kyoto",
    country: "Japan",
    description: "Tradition, temples and tranquil gardens.",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Bali",
    country: "Indonesia",
    description: "Tropical escapes and beautiful sunsets.",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Paris",
    country: "France",
    description: "Romance, culture and timeless charm.",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Seoul",
    country: "South Korea",
    description: "Discover a city of culture and creativity.",
    image:
      "https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=900&q=85",
  },
];

const deals = [
  {
    category: "HOTEL DEALS",
    title: "Stay somewhere beautiful",
    description: "Explore accommodation options for your next getaway.",
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=85",
    button: "Explore stays",
    tab: "Hotels",
  },
  {
    category: "FLIGHT DEALS",
    title: "Let the journey begin",
    description: "Start planning your next adventure around the world.",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=85",
    button: "Explore flights",
    tab: "Flights",
  },
  {
    category: "EXPERIENCES",
    title: "Make every moment count",
    description: "Find inspiration for memorable activities and experiences.",
    image:
      "https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=900&q=85",
    button: "Discover experiences",
    tab: "Activities",
  },
];

function App() {
  const [activeTab, setActiveTab] = useState("Hotels");
  const [currentView, setCurrentView] = useState("home");
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  // Messages (kept separate so the same text doesn't appear in several places)
  const [message, setMessage] = useState(""); // global banner + profile page
  const [searchMessage, setSearchMessage] = useState(""); // booking panel
  const [authMessage, setAuthMessage] = useState(""); // login / sign-up modal

  // Authentication
  const [accountType, setAccountType] = useState("");
  const [accountName, setAccountName] = useState("");
  const [accountEmail, setAccountEmail] = useState("");
  const [accountPassword, setAccountPassword] = useState("");
  const [accountLoading, setAccountLoading] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [pendingView, setPendingView] = useState("");

  // Profile information
  const [profileName, setProfileName] = useState("");
  const [profileEmail, setProfileEmail] = useState("");
  const [profilePhone, setProfilePhone] = useState("");
  const [profileAddress, setProfileAddress] = useState("");
  const [profileCountry, setProfileCountry] = useState("Singapore");
  const [profileCurrency, setProfileCurrency] = useState("SGD");
  const [profilePaymentMethod, setProfilePaymentMethod] = useState("");
  const [profileLoading, setProfileLoading] = useState(false);

  // Rewards points (read-only: users can view but never change their points)
  const [rewardsPoints, setRewardsPoints] = useState(0);
  const [rewardsLoading, setRewardsLoading] = useState(false);

  // Saved trips
  const [trips, setTrips] = useState([]);
  const [tripsLoading, setTripsLoading] = useState(false);
  const [tripDestination, setTripDestination] = useState("");
  const [tripStartDate, setTripStartDate] = useState("");
  const [tripEndDate, setTripEndDate] = useState("");
  const [tripNotes, setTripNotes] = useState("");
  const [tripMessage, setTripMessage] = useState("");
  const [tripSaving, setTripSaving] = useState(false);
  const [editingTripId, setEditingTripId] = useState(null);

  // Booking search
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

  function formatUser(user) {
    if (!user) return null;

    return {
      id: user.id,
      email: user.email,
      name:
        user.user_metadata?.full_name ||
        user.email?.split("@")[0] ||
        "Traveler",
    };
  }

  // Check the current Supabase login session.
  useEffect(() => {
    let mounted = true;

    async function checkLogin() {
      const { data, error } = await supabase.auth.getSession();

      if (error) {
        console.error("Unable to check login session:", error);
        return;
      }

      if (mounted) {
        setLoggedInUser(formatUser(data.session?.user));
      }
    }

    checkLogin();

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;

      setLoggedInUser(formatUser(session?.user));

      // If the session ends (expired or signed out elsewhere), leave
      // any page that needs a logged-in user.
      if (!session) {
        setTrips([]);
        setCurrentView("home");
      }
    });

    return () => {
      mounted = false;
      data.subscription.unsubscribe();
    };
  }, []);

  function fillProfile(user) {
    const details = user.user_metadata || {};

    setProfileName(details.full_name || "");
    setProfileEmail(user.email || "");
    setProfilePhone(details.contact_number || "");
    setProfileAddress(details.address || "");
    setProfileCountry(details.country || "Singapore");
    setProfileCurrency(details.currency || "SGD");
    setProfilePaymentMethod(details.payment_method_label || "");
  }

  // Load profile details from Supabase user metadata.
  async function openProfile() {
    setMessage("");
    setTripMessage("");
    setProfileMenuOpen(false);

    if (!loggedInUser) {
      openAccount("Log in", "profile");
      return;
    }

    const { data, error } = await supabase.auth.getUser();

    if (error) {
      setMessage(error.message);
      return;
    }

    fillProfile(data.user);
    setCurrentView("profile");
  }
  async function openCountryCurrency() {
    setMessage("");
    setTripMessage("");
    setProfileMenuOpen(false);

    if (!loggedInUser) {
      openAccount("Log in", "countryCurrency");
      return;
    }

    const { data, error } = await supabase.auth.getUser();

    if (error) {
      setMessage(error.message);
      return;
    }

    fillProfile(data.user);
    setCurrentView("countryCurrency");
  }
  async function openPaymentMethods() {
    setMessage("");
    setTripMessage("");
    setProfileMenuOpen(false);

    if (!loggedInUser) {
      openAccount("Log in", "paymentMethods");
      return;
    }

    const { data, error } = await supabase.auth.getUser();

    if (error) {
      setMessage(error.message);
      return;
    }

    fillProfile(data.user);
    setCurrentView("paymentMethods");
  }
  function openAccountSettings() {
    setMessage("");
    setTripMessage("");
    setProfileMenuOpen(false);

    if (!loggedInUser) {
      openAccount("Log in", "accountSettings");
      return;
    }

    setCurrentView("accountSettings");
  }
  // Rewards are stored in the Supabase "rewards" table.
  // Row-level security lets each user read only their own points.
  async function loadRewards() {
    setRewardsLoading(true);

    try {
      const { data, error } = await supabase
        .from("rewards")
        .select("points")
        .maybeSingle();

      if (error) {
        console.error("Unable to load rewards:", error);
        setMessage("Unable to load your rewards points.");
        return;
      }

      // No row yet means the user has not earned any points.
      setRewardsPoints(data?.points ?? 0);
    } catch (error) {
      console.error("Unable to load rewards:", error);
      setMessage("Unable to load your rewards points. Please try again.");
    } finally {
      setRewardsLoading(false);
    }
  }
  function openRewards() {
    setMessage("");
    setTripMessage("");
    setProfileMenuOpen(false);

    if (!loggedInUser) {
      openAccount("Log in", "rewards");
      return;
    }

    setCurrentView("rewards");
    loadRewards();
  }
  async function saveProfile(event) {
    event.preventDefault();

    if (profileLoading) return;

    setProfileLoading(true);
    setMessage("");

    try {
      const { data, error } = await supabase.auth.updateUser({
        data: {
          full_name: profileName.trim(),
          contact_number: profilePhone.trim(),
          address: profileAddress.trim(),
          country: profileCountry,
          currency: profileCurrency,
          payment_method_label: profilePaymentMethod,
        },
      });

      if (error) {
        setMessage(error.message);
        return;
      }

      setLoggedInUser(formatUser(data.user));
      setMessage("Your profile has been updated.");
    } catch (error) {
      console.error("Profile update failed:", error);
      setMessage("Unable to update your profile. Please try again.");
    } finally {
      setProfileLoading(false);
    }
  }
  async function savePreferences(event) {
    event.preventDefault();

    if (profileLoading) return;

    setProfileLoading(true);
    setMessage("");

    try {
      const { error } = await supabase.auth.updateUser({
        data: {
          country: profileCountry,
          currency: profileCurrency,
        },
      });

      if (error) {
        setMessage(error.message);
        return;
      }

      setMessage("Your country and currency have been updated.");
    } catch (error) {
      console.error("Preference update failed:", error);
      setMessage("Unable to save your preferences. Please try again.");
    } finally {
      setProfileLoading(false);
    }
  }
  async function savePaymentMethod(event) {
    event.preventDefault();

    if (profileLoading) return;

    setProfileLoading(true);
    setMessage("");

    try {
      // Saves the preferred payment type only. Never store card details here.
      const { error } = await supabase.auth.updateUser({
        data: {
          payment_method_label: profilePaymentMethod,
        },
      });

      if (error) {
        setMessage(error.message);
        return;
      }

      setMessage("Your payment preference has been updated.");
    } catch (error) {
      console.error("Payment preference update failed:", error);
      setMessage("Unable to save your payment preference. Please try again.");
    } finally {
      setProfileLoading(false);
    }
  }
  // Checks the current password first, then saves the new one.
  // Returns { success, message } for the Account Settings page to show.
  async function changePassword(currentPassword, newPassword) {
    try {
      const { error: checkError } = await supabase.auth.signInWithPassword({
        email: loggedInUser.email,
        password: currentPassword,
      });

      if (checkError) {
        return {
          success: false,
          message: "Your current password is incorrect.",
        };
      }

      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) {
        return { success: false, message: error.message };
      }

      return { success: true, message: "Your password has been updated." };
    } catch (error) {
      console.error("Password update failed:", error);
      return {
        success: false,
        message: "Unable to update your password. Please try again.",
      };
    }
  }

  // Saved trips are stored in the Supabase "trips" table.
  // Row-level security makes sure each user only sees their own trips.
  async function loadTrips() {
    setTripsLoading(true);
    setTripMessage("");

    try {
      const { data, error } = await supabase
        .from("trips")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Unable to load trips:", error);
        setTripMessage(error.message || "Unable to load your trips.");
        return;
      }

      setTrips(data || []);
    } catch (error) {
      console.error("Unable to load trips:", error);
      setTripMessage("Unable to load your trips. Please try again.");
    } finally {
      setTripsLoading(false);
    }
  }

  async function saveTrip(event) {
    event.preventDefault();

    if (tripSaving) return;

    if (tripStartDate && tripEndDate && tripEndDate < tripStartDate) {
      setTripMessage("Your end date cannot be before your start date.");
      return;
    }

    setTripSaving(true);
    setTripMessage("");

    try {
      const tripData = {
        destination: tripDestination.trim(),
        start_date: tripStartDate || null,
        end_date: tripEndDate || null,
        notes: tripNotes.trim(),
      };

      const wasEditing = Boolean(editingTripId);

      // user_id is filled in automatically by the database (auth.uid()).
      const { error } = wasEditing
        ? await supabase
          .from("trips")
          .update(tripData)
          .eq("id", editingTripId)
        : await supabase.from("trips").insert(tripData);

      if (error) {
        console.error("Trip save failed:", error);
        setTripMessage(error.message || "Unable to save your trip.");
        return;
      }

      setTripDestination("");
      setTripStartDate("");
      setTripEndDate("");
      setTripNotes("");
      setEditingTripId(null);

      await loadTrips();
      setTripMessage(
        wasEditing
          ? "Your trip has been updated."
          : "Your trip has been saved."
      );
    } catch (error) {
      console.error("Trip save failed:", error);
      setTripMessage("Unable to save your trip. Please try again.");
    } finally {
      setTripSaving(false);
    }
  }

  function editTrip(trip) {
    setEditingTripId(trip.id);
    setTripDestination(trip.destination);
    setTripStartDate(trip.start_date || "");
    setTripEndDate(trip.end_date || "");
    setTripNotes(trip.notes || "");
    setTripMessage("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelTripEdit() {
    setEditingTripId(null);
    setTripDestination("");
    setTripStartDate("");
    setTripEndDate("");
    setTripNotes("");
    setTripMessage("");
  }

  async function deleteTrip(tripId) {
    if (!window.confirm("Are you sure you want to delete this saved trip?")) {
      return;
    }

    setTripMessage("");

    try {
      const { error } = await supabase.from("trips").delete().eq("id", tripId);

      if (error) {
        console.error("Trip deletion failed:", error);
        setTripMessage(error.message || "Unable to delete this trip.");
        return;
      }

      if (editingTripId === tripId) {
        cancelTripEdit();
      }

      await loadTrips();
      setTripMessage("Your trip has been deleted.");
    } catch (error) {
      console.error("Trip deletion failed:", error);
      setTripMessage("Unable to delete this trip. Please try again.");
    }
  }

  function openTrips() {
    setMessage("");
    setTripMessage("");
    setProfileMenuOpen(false);

    if (!loggedInUser) {
      openAccount("Log in", "trips");
      return;
    }

    cancelTripEdit();
    setCurrentView("trips");
    loadTrips();
  }

  function returnHome() {
    setCurrentView("home");
    setProfileMenuOpen(false);
    setMessage("");
    setTripMessage("");
  }

  function openAccount(type, nextView = "") {
    setMessage("");
    setAuthMessage("");
    setAccountName("");
    setAccountEmail("");
    setAccountPassword("");
    setPendingView(nextView);
    setAccountType(type);
    setProfileMenuOpen(false);
  }

  function closeAccount() {
    if (accountLoading) return;

    setAccountType("");
    setAuthMessage("");
    setPendingView("");
  }

  async function handleAccount(event) {
    event.preventDefault();

    if (accountLoading) return;

    setAccountLoading(true);
    setAuthMessage("");

    try {
      const email = accountEmail.trim();
      let result;

      if (accountType === "Sign up") {
        result = await supabase.auth.signUp({
          email,
          password: accountPassword,
          options: {
            data: {
              full_name: accountName.trim(),
              contact_number: "",
              address: "",
              country: "Singapore",
              currency: "SGD",
              payment_method_label: "",
            },
          },
        });
      } else {
        result = await supabase.auth.signInWithPassword({
          email,
          password: accountPassword,
        });
      }

      if (result.error) {
        setAuthMessage(result.error.message);
        return;
      }

      // With email confirmation on, Supabase returns a user with no
      // identities (and no error) when the email is already registered.
      if (
        accountType === "Sign up" &&
        result.data.user?.identities?.length === 0
      ) {
        setAuthMessage(
          "This email is already registered. Please log in instead."
        );
        return;
      }

      if (accountType === "Sign up" && !result.data.session) {
        setAccountType("");
        setPendingView("");
        setMessage(
          "Your account has been created. Please check your email to confirm your account before logging in."
        );
        return;
      }

      const user = result.data.user;
      const nextView = pendingView;

      setLoggedInUser(formatUser(user));
      setAccountType("");
      setAccountName("");
      setAccountEmail("");
      setAccountPassword("");
      setPendingView("");

      // Take the user to the page they originally wanted.
      if (nextView === "profile") {
        fillProfile(user);
        setCurrentView("profile");
      } else if (nextView === "countryCurrency") {
        fillProfile(user);
        setCurrentView("countryCurrency");
      } else if (nextView === "paymentMethods") {
        fillProfile(user);
        setCurrentView("paymentMethods");
      } else if (nextView === "accountSettings") {
        setCurrentView("accountSettings");
      } else if (nextView === "rewards") {
        setCurrentView("rewards");
        loadRewards();
      } else if (nextView === "trips") {
        cancelTripEdit();
        setCurrentView("trips");
        loadTrips();
      } else {
        setCurrentView("home");
      }
    } catch (error) {
      console.error("Account request failed:", error);
      setAuthMessage("Unable to connect to Supabase. Please try again.");
    } finally {
      setAccountLoading(false);
    }
  }

  async function handleLogout() {
    setMessage("");
    setProfileMenuOpen(false);

    const { error } = await supabase.auth.signOut();

    if (error) {
      setMessage(error.message);
      return;
    }

    setLoggedInUser(null);
    setTrips([]);
    cancelTripEdit();
    setCurrentView("home");
    setMessage("You have logged out successfully.");
  }

  function changeTab(type) {
    setActiveTab(type);
    setSearchMessage("");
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

        setSearchMessage(
          "Your multi-city flight details are ready. Live flight search is not connected yet."
        );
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

      setSearchMessage(
        "Your " +
        (flightType === "oneWay" ? "one-way" : "round-trip") +
        " flight details are ready. Live flight search is not connected yet."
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

    setSearchMessage(
      "Your " +
      activeTab.toLowerCase() +
      " search is ready. Live booking services are not connected yet."
    );
  }

  function selectDeal(tab) {
    setActiveTab(tab);
    setCurrentView("home");
    setSearchMessage("");
    setMessage("");

    setTimeout(() => {
      document.getElementById("booking")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 50);
  }

  function goToDealsRewards() {
    returnHome();
    setTimeout(() => {
      document.getElementById("deals-rewards")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 50);
  }

  function goToExplore() {
    returnHome();
    setTimeout(() => {
      document.getElementById("explore")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 50);
  }

  return (
    <div className="website">
      <header className="navbar">
        <a
          className="brand"
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            returnHome();
          }}
        >
          <span className="brand-name">
            <span className="brand-mark">I</span>TRAVEL
          </span>
          <span className="brand-tagline">TRAVEL. DISCOVER. BEGIN AGAIN.</span>
        </a>

        <nav className="nav-actions">
          <button className="login-link" type="button" onClick={goToExplore}>
            Explore
          </button>

          <button
            className="login-link"
            type="button"
            onClick={goToDealsRewards}
          >
            Deals &amp; Rewards
          </button>

          {loggedInUser ? (
            <div className="profile-dropdown">
              <button
                className="profile-dropdown-button"
                type="button"
                onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                aria-expanded={profileMenuOpen}
                aria-label="Open account menu"
              >
                <span className="profile-avatar">
                  {loggedInUser.name.charAt(0).toUpperCase()}
                </span>
                <span className="profile-button-name">
                  {loggedInUser.name}
                </span>
                <span aria-hidden="true">⌄</span>
              </button>

              {profileMenuOpen && (
                <>
                  <button
                    type="button"
                    className="dropdown-dismiss"
                    aria-label="Close account menu"
                    onClick={() => setProfileMenuOpen(false)}
                  />

                  <div className="profile-dropdown-menu">
                    <div className="profile-dropdown-heading">
                      <strong>{loggedInUser.name}</strong>
                      <span>{loggedInUser.email}</span>
                    </div>

                    <button type="button" onClick={openProfile}>
                      Personal Information
                    </button>

                    <button type="button" onClick={openTrips}>
                      My Trips
                    </button>

                    <button type="button" onClick={openRewards}>
                      Rewards Points
                    </button>

                    <button type="button" onClick={openPaymentMethods}>
                      Payment Methods
                    </button>

                    <button type="button" onClick={openCountryCurrency}>
                      Country &amp; Currency
                    </button>

                    <button type="button" onClick={openAccountSettings}>
                      Account Settings
                    </button>

                    <button
                      className="dropdown-logout"
                      type="button"
                      onClick={handleLogout}
                    >
                      Log out
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <>
              <button
                className="login-link"
                type="button"
                onClick={() => openAccount("Log in")}
              >
                Log in
              </button>

              <button
                className="signup-button"
                type="button"
                onClick={() => openAccount("Sign up")}
              >
                Sign up
              </button>
            </>
          )}
        </nav>
      </header>

      {message && currentView === "home" && (
        <p className="status-message global-message" role="status">
          {message}
        </p>
      )}

      <main>

        {currentView === "home" && (
          <Home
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
            destinations={destinations}
            setActiveTab={setActiveTab}
            setSearchMessage={setSearchMessage}
            deals={deals}
            selectDeal={selectDeal}
            loggedInUser={loggedInUser}
            openAccount={openAccount}
            openTrips={openTrips}
          />
        )}


        {currentView === "profile" && (
          <ProfilePage
            saveProfile={saveProfile}
            profileName={profileName}
            setProfileName={setProfileName}
            profilePhone={profilePhone}
            setProfilePhone={setProfilePhone}
            profileEmail={profileEmail}
            profileAddress={profileAddress}
            setProfileAddress={setProfileAddress}
            profileCountry={profileCountry}
            setProfileCountry={setProfileCountry}
            profileCurrency={profileCurrency}
            setProfileCurrency={setProfileCurrency}
            profilePaymentMethod={profilePaymentMethod}
            setProfilePaymentMethod={setProfilePaymentMethod}
            profileLoading={profileLoading}
            returnHome={returnHome}
            message={message}
          />
        )}
        {currentView === "countryCurrency" && (
          <CountryCurrencyPage
            profileCountry={profileCountry}
            setProfileCountry={setProfileCountry}
            profileCurrency={profileCurrency}
            setProfileCurrency={setProfileCurrency}
            savePreferences={savePreferences}
            profileLoading={profileLoading}
            returnHome={returnHome}
            message={message}
          />
        )}
        {currentView === "paymentMethods" && (
          <PaymentMethodsPage
            profilePaymentMethod={profilePaymentMethod}
            setProfilePaymentMethod={setProfilePaymentMethod}
            savePaymentMethod={savePaymentMethod}
            profileLoading={profileLoading}
            returnHome={returnHome}
            message={message}
          />
        )}
        {currentView === "accountSettings" && loggedInUser && (
          <AccountSettingsPage
            accountEmail={loggedInUser.email}
            changePassword={changePassword}
            returnHome={returnHome}
          />
        )}
        {currentView === "rewards" && (
          <RewardsPointsPage
            rewardsPoints={rewardsPoints}
            rewardsLoading={rewardsLoading}
            returnHome={returnHome}
            message={message}
          />
        )}

        {/* MY TRIPS */}
        {currentView === "trips" && (
          <MyTrips
            saveTrip={saveTrip}
            editingTripId={editingTripId}
            tripDestination={tripDestination}
            setTripDestination={setTripDestination}
            tripStartDate={tripStartDate}
            setTripStartDate={setTripStartDate}
            tripEndDate={tripEndDate}
            setTripEndDate={setTripEndDate}
            tripNotes={tripNotes}
            setTripNotes={setTripNotes}
            tripSaving={tripSaving}
            cancelTripEdit={cancelTripEdit}
            tripMessage={tripMessage}
            tripsLoading={tripsLoading}
            trips={trips}
            editTrip={editTrip}
            deleteTrip={deleteTrip}
            returnHome={returnHome}
          />
        )}
      </main>

      {/* FOOTER */}

      <footer className="footer">
        <div className="footer-simple">
          <span className="footer-brand">
            <span className="brand-mark">I</span>TRAVEL
          </span>
          <p>Your next journey starts here.</p>
          <small>© {new Date().getFullYear()} I TRAVEL. All rights reserved.</small>
        </div>
      </footer>


      {/* LOGIN AND SIGN-UP MODAL */}
      <AccountModal
        accountType={accountType}
        closeAccount={closeAccount}
        handleAccount={handleAccount}
        accountName={accountName}
        setAccountName={setAccountName}
        accountEmail={accountEmail}
        setAccountEmail={setAccountEmail}
        accountPassword={accountPassword}
        setAccountPassword={setAccountPassword}
        accountLoading={accountLoading}
        authMessage={authMessage}
      />
    </div>
  )
}

export default App;