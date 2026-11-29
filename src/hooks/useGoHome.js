import { useLocation } from "wouter";

// Go to the home page, then scroll to a section (or to the top).
function useGoHome() {
  const [, navigate] = useLocation();

  return function goHome(sectionId) {
    navigate("/");
    setTimeout(() => {
      if (sectionId) {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, 50);
  };
}

export default useGoHome;
