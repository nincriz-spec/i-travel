import { useEffect, useState } from "react";
import { supabase } from "../supabase";

// Rewards points are stored in the Supabase "rewards" table.
// Row-level security lets each user read (never change) only their own points.

function useRewards() {
  const [rewardsPoints, setRewardsPoints] = useState(0);
  const [rewardsLoading, setRewardsLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;

    async function loadRewards() {
      try {
        const { data, error } = await supabase
          .from("rewards")
          .select("points")
          .maybeSingle();

        if (!active) return;

        if (error) {
          console.error("Unable to load rewards:", error);
          setMessage("Unable to load your rewards points.");
          return;
        }

        // No row yet means the user has not earned any points.
        setRewardsPoints(data?.points ?? 0);
      } catch (error) {
        console.error("Unable to load rewards:", error);
        if (active) {
          setMessage("Unable to load your rewards points. Please try again.");
        }
      } finally {
        if (active) setRewardsLoading(false);
      }
    }

    loadRewards();

    return () => {
      active = false;
    };
  }, []);

  return { rewardsPoints, rewardsLoading, message };
}

export default useRewards;
