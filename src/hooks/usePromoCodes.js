import { useEffect, useState } from "react";
import { supabase } from "../supabase";

// Promo codes from the Supabase "promo_codes" table.
// Members (logged in) get the full codes. Logged-out visitors only get a
// teaser (partner, discount and title) from the promo_teasers() function,
// because the table itself is readable by members only.

function todayText() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function usePromoCodes(userId) {
  const [promos, setPromos] = useState([]);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const { data, error } = userId
          ? await supabase
              .from("promo_codes")
              .select("*")
              .gte("book_by", todayText())
              .order("sort_order", { ascending: true })
          : await supabase.rpc("promo_teasers");

        if (error) {
          console.error("Unable to load promo codes:", error);
          return;
        }

        if (active) setPromos(data || []);
      } catch (error) {
        console.error("Unable to load promo codes:", error);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [userId]);

  return promos;
}

export default usePromoCodes;
