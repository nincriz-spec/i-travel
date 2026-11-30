import { useCallback, useEffect, useState } from "react";
import { supabase } from "../supabase";

// Coupons (redeemed points) from the Supabase "redemptions" table.
// Every change goes through server functions, which check the rules
// (enough points, one coupon at a time, booking of ₱2,000 or more).

function cleanError(error) {
  return (error?.message || "Something went wrong. Please try again.").replace(
    /^.*?exception:\s*/i,
    ""
  );
}

function useRedemptions(onPointsChange) {
  const [coupons, setCoupons] = useState([]);
  const [busy, setBusy] = useState(false);
  const [couponMessage, setCouponMessage] = useState("");

  const loadCoupons = useCallback(async () => {
    await supabase.rpc("expire_my_coupons");

    const { data, error } = await supabase
      .from("redemptions")
      .select(
        "id, coupon, peso_value, status, booking_partner, booking_ref, booking_amount, payout_method, expires_at, created_at"
      )
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Unable to load coupons:", error);
      return;
    }

    setCoupons(data || []);
  }, []);

  useEffect(() => {
    loadCoupons();
  }, [loadCoupons]);

  async function run(action, successText) {
    if (busy) return false;
    setBusy(true);
    setCouponMessage("");

    try {
      const { error } = await action();
      if (error) {
        setCouponMessage(cleanError(error));
        return false;
      }
      setCouponMessage(successText);
      await loadCoupons();
      onPointsChange?.();
      return true;
    } catch (error) {
      setCouponMessage(cleanError(error));
      return false;
    } finally {
      setBusy(false);
    }
  }

  const redeem = () =>
    run(
      () => supabase.rpc("redeem_points"),
      "Your coupon is ready. Book through iTravel, then send us your booking below."
    );

  const submitCoupon = (coupon, form) =>
    run(
      () =>
        supabase.rpc("submit_coupon", {
          p_coupon: coupon,
          p_partner: form.partner,
          p_booking_ref: form.bookingRef,
          p_booking_amount: Number(form.amount),
          p_payout_method: form.method,
          p_payout_details: form.details,
        }),
      "Thanks! We'll check your booking and send your ₱100 once it's confirmed."
    );

  const cancelCoupon = (coupon) =>
    run(
      () => supabase.rpc("cancel_coupon", { p_coupon: coupon }),
      "Coupon cancelled. Your points are back."
    );

  return { coupons, busy, couponMessage, redeem, submitCoupon, cancelCoupon };
}

export default useRedemptions;
