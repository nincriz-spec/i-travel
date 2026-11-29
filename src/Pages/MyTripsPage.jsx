import { useLocation } from "wouter";
import MyTrips from "../Components/MyTrips.jsx";
import useTrips from "../hooks/useTrips.js";

function MyTripsPage() {
  const trips = useTrips();
  const [, navigate] = useLocation();

  return <MyTrips {...trips} returnHome={() => navigate("/")} />;
}

export default MyTripsPage;
