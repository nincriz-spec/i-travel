import { useCallback, useEffect, useState } from "react";
import { supabase } from "../supabase";

// Rewards points come from the Supabase "points_ledger" table: one row for
// every change (welcome bonus, booking, redeem). Row-level security lets
// each member read only their own rows, and never change them.

export const PESO_PER_POINT = 0.1; // 1,000 points = ₱100

function useRewards() {
  const [entries, setEntries] = useState([]);
  const [rewardsLoading, setRewardsLoading] = useState(true);
  const [message, setMessage] = useState("");

  const loadRewards = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from("points_ledger")
        .select("id, kind, points, status, description, created_at")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Unable to load rewards:", error);
        setMessage("Unable to load your rewards points.");
        return;
      }

      setEntries(data || []);
    } catch (error) {
      console.error("Unable to load rewards:", error);
      setMessage("Unable to load your rewards points. Please try again.");
    } finally {
      setRewardsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRewards();
  }, [loadRewards]);

  const sum = (status) =>
    entries
      .filter((entry) => entry.status === status)
      .reduce((total, entry) => total + entry.points, 0);

  return {
    entries,
    rewardsPoints: sum("confirmed"),
    pendingPoints: sum("pending"),
    rewardsLoading,
    message,
    reloadRewards: loadRewards,
  };
}

export default useRewards;
