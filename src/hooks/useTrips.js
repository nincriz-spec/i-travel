import { useState } from "react";
import { supabase } from "../supabase";

// My Trips: load, add, edit and delete saved trips.
// Trips are stored in the Supabase "trips" table.
// Row-level security makes sure each user only sees their own trips.

function useTrips() {
  const [trips, setTrips] = useState([]);
  const [tripsLoading, setTripsLoading] = useState(false);
  const [tripDestination, setTripDestination] = useState("");
  const [tripStartDate, setTripStartDate] = useState("");
  const [tripEndDate, setTripEndDate] = useState("");
  const [tripNotes, setTripNotes] = useState("");
  const [tripMessage, setTripMessage] = useState("");
  const [tripSaving, setTripSaving] = useState(false);
  const [editingTripId, setEditingTripId] = useState(null);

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

  // Forget the trips on screen (used when logging out).
  function clearTrips() {
    setTrips([]);
    cancelTripEdit();
  }

  return {
    trips,
    tripsLoading,
    tripDestination,
    setTripDestination,
    tripStartDate,
    setTripStartDate,
    tripEndDate,
    setTripEndDate,
    tripNotes,
    setTripNotes,
    tripMessage,
    setTripMessage,
    tripSaving,
    editingTripId,
    loadTrips,
    saveTrip,
    editTrip,
    cancelTripEdit,
    deleteTrip,
    clearTrips,
  };
}

export default useTrips;