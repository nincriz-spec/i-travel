import { lazy, Suspense, useEffect } from "react";
import { Route, Switch, useLocation } from "wouter";
import "./App.css";
import { AuthProvider } from "./context/AuthContext.jsx";
import Header from "./Components/Header.jsx";
import Footer from "./Components/Footer.jsx";
import ProtectedRoute from "./Components/ProtectedRoute.jsx";
import Home from "./Pages/Home.jsx";
import MyTripsPage from "./Pages/MyTripsPage.jsx";
import ProfilePage from "./Pages/ProfilePage.jsx";
import AccountSettingsPage from "./Pages/AccountSettingsPage.jsx";
import RewardsPointsPage from "./Pages/RewardsPointsPage.jsx";
import InfoPage from "./Pages/InfoPage.jsx";
import RewardsTermsPage from "./Pages/RewardsTermsPage.jsx";
import NotFoundPage from "./Pages/NotFoundPage.jsx";
import MemoirsPage from "./Pages/MemoirsPage.jsx";
import MemoirPage from "./Pages/MemoirPage.jsx";

// Loaded only when someone opens /admin, so visitors never download it.
const AdminPage = lazy(() => import("./Pages/AdminPage.jsx"));

// Start every new page at the top, and give the home page and the Travel
// Memoirs pages the dark (charcoal) theme; account pages stay light.
function PageSetup() {
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    const dark = location === "/" || location.startsWith("/memoirs");
    document.body.dataset.theme = dark ? "dark" : "light";
  }, [location]);

  return null;
}

function App() {
  return (
    <AuthProvider>
      <div className="website">
        <PageSetup />
        <Header />

        <main>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/about" component={InfoPage} />
            <Route path="/rewards-terms" component={RewardsTermsPage} />
            <Route path="/memoirs" component={MemoirsPage} />
            <Route path="/memoirs/:slug" component={MemoirPage} />

            <Route path="/trips">
              <ProtectedRoute><MyTripsPage /></ProtectedRoute>
            </Route>
            <Route path="/rewards">
              <ProtectedRoute><RewardsPointsPage /></ProtectedRoute>
            </Route>
            <Route path="/profile">
              <ProtectedRoute><ProfilePage /></ProtectedRoute>
            </Route>
            <Route path="/account-settings">
              <ProtectedRoute><AccountSettingsPage /></ProtectedRoute>
            </Route>

            <Route path="/admin">
              <ProtectedRoute>
                <Suspense fallback={null}>
                  <AdminPage />
                </Suspense>
              </ProtectedRoute>
            </Route>

            <Route component={NotFoundPage} />
          </Switch>
        </main>

        <Footer />
      </div>
    </AuthProvider>
  );
}

export default App;
