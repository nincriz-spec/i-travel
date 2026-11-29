import { useLocation } from "wouter";
import Profile from "../Components/Profile.jsx";
import useProfile from "../hooks/useProfile.js";

function ProfilePage() {
  const profile = useProfile();
  const [, navigate] = useLocation();

  return <Profile {...profile} returnHome={() => navigate("/")} />;
}

export default ProfilePage;
