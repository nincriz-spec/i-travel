import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import { useAuth } from "../context/AuthContext.jsx";

// Asks the server whether the logged-in member is an admin.
// This only decides what to show: every admin action is checked
// again on the server, so changing it in the browser does nothing.
function useIsAdmin() {
  const { user } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    let active = true;

    if (!user?.id) {
      setIsAdmin(false);
      setChecked(true);
      return undefined;
    }

    setChecked(false);
    supabase.rpc("is_admin").then(({ data, error }) => {
      if (!active) return;
      setIsAdmin(!error && data === true);
      setChecked(true);
    });

    return () => {
      active = false;
    };
  }, [user?.id]);

  return { isAdmin, adminChecked: checked };
}

export default useIsAdmin;
