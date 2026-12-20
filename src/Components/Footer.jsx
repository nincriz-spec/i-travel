import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import useGoHome from "../hooks/useGoHome.js";
import Logo from "./Logo.jsx";

// Shown in the "Contact" row. Put your public email here.
const CONTACT_EMAIL = "admin@itravelmemoirs.com";

// The footer is an airport departures board: each link is a "flight",
// and its letters flip in like a split-flap display when it scrolls into view.

function FlapText({ text }) {
  return (
    <span className="flap" aria-label={text}>
      {text.split("").map((letter, index) => (
        <span
          key={index}
          className={letter === " " ? "flap-space" : "flap-letter"}
          style={{ animationDelay: `${index * 45}ms` }}
          aria-hidden="true"
        >
          {letter}
        </span>
      ))}
    </span>
  );
}

function useLocalTime() {
  const format = () =>
    new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
  const [time, setTime] = useState(format);

  useEffect(() => {
    const timer = setInterval(() => setTime(format()), 30000);
    return () => clearInterval(timer);
  }, []);

  return time;
}

function Footer() {
  const goHome = useGoHome();
  const [, navigate] = useLocation();
  const time = useLocalTime();
  const year = new Date().getFullYear();

  const flights = [
    { code: "IT 101", name: "Travel Memoirs", gate: "M1", status: "Boarding", go: () => navigate("/memoirs") },
    { code: "IT 204", name: "Deals", gate: "D2", status: "On time", go: () => goHome("deals-rewards") },
    { code: "IT 310", name: "My Trips", gate: "T3", status: "On time", go: () => navigate("/trips") },
    { code: "IT 412", name: "Rewards", gate: "R4", status: "Now open", go: () => navigate("/rewards") },
    {
      code: "IT 500",
      name: "Contact",
      gate: "C5",
      status: "Always open",
      go: () => {
        window.location.href = `mailto:${CONTACT_EMAIL}`;
      },
    },
  ];

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <button
            type="button"
            className="footer-wordmark"
            onClick={() => goHome()}
            aria-label="iTravel home"
          >
            <Logo size="footer" />
          </button>
          <p className="footer-motto">Every journey begins with a single departure.</p>
        </div>

        <div className="board reveal">
          <div className="board-head">
            <span>DEPARTURES</span>
            <span>LOCAL TIME {time}</span>
          </div>

          <div className="board-row board-labels" aria-hidden="true">
            <span>FLIGHT</span>
            <span>DESTINATION</span>
            <span>GATE</span>
            <span>STATUS</span>
          </div>

          {flights.map((flight) => (
            <button key={flight.code} type="button" className="board-row" onClick={flight.go}>
              <span className="board-code">{flight.code}</span>
              <FlapText text={flight.name.toUpperCase()} />
              <span className="board-gate">{flight.gate}</span>
              <span className={`board-status${flight.status === "On time" ? "" : " is-live"}`}>
                {flight.status} <span aria-hidden="true">→</span>
              </span>
            </button>
          ))}
        </div>

        <div className="footer-bottom">
          <small>
            © {year} iTravel Memoirs · <Link href="/about">About</Link> ·{" "}
            <Link href="/rewards-terms">Rewards terms</Link> ·{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </small>
          <small>Bookings are made with our partners. We may earn a commission.</small>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
