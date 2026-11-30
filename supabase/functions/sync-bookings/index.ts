// Supabase Edge Function: sync-bookings
// Runs once a day (Supabase Cron). Asks Travelpayouts for recent bookings
// from each partner in PROGRAMS, and gives members points for bookings that
// came from their own clicks on iTravel (matched by Sub ID).
//
// Secrets (Supabase > Edge Functions > Secrets), set by the site owner:
//   TRAVELPAYOUTS_API_TOKEN  your Travelpayouts API token
//   SYNC_SECRET              any long random text; the cron job sends it
// SUPABASE_URL and the secret key are provided automatically by Supabase.
// Turn OFF "Verify JWT" for this function: it checks SYNC_SECRET instead.

import { createClient } from "jsr:@supabase/supabase-js@2";

const PROGRAMS: Record<string, number> = {
  klook: 137,
  kkday: 633,
  tiqets: 89,
  airalo: 541,
  gettransfer: 147,
  economybookings: 10,
};
const DAYS_BACK = 120; // KKday can take weeks to confirm a booking
const PAGE_SIZE = 1000;
const API = "https://api.travelpayouts.com/statistics/v1/execute_query";

type Row = Record<string, unknown>;

async function fetchPage(token: string, campaignId: number, since: string, offset: number, fields: string[]) {
  const response = await fetch(API, {
    method: "POST",
    headers: { "X-Access-Token": token, "Content-Type": "application/json" },
    body: JSON.stringify({
      fields,
      filters: [
        { field: "date", op: "ge", value: since },
        { field: "type", op: "eq", value: "action" },
        { field: "campaign_id", op: "eq", value: campaignId },
      ],
      sort: [{ field: "date", order: "desc" }],
      offset,
      limit: PAGE_SIZE,
    }),
  });

  if (!response.ok) {
    throw new Error(`Travelpayouts ${response.status}: ${(await response.text()).slice(0, 300)}`);
  }

  const data = await response.json();
  return (data.results ?? []) as Row[];
}

Deno.serve(async (request) => {
  const secret = Deno.env.get("SYNC_SECRET");
  if (!secret || request.headers.get("x-sync-secret") !== secret) {
    return new Response("Not allowed", { status: 401 });
  }

  const token = Deno.env.get("TRAVELPAYOUTS_API_TOKEN");
  if (!token) {
    return new Response("TRAVELPAYOUTS_API_TOKEN is not set", { status: 500 });
  }

  // New projects provide SUPABASE_SECRET_KEYS; older ones SUPABASE_SERVICE_ROLE_KEY.
  let serverKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
  try {
    serverKey = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") ?? "{}").default ?? serverKey;
  } catch {
    // keep the service role key
  }
  if (!serverKey) {
    return new Response("No Supabase secret key available", { status: 500 });
  }

  const supabase = createClient(Deno.env.get("SUPABASE_URL")!, serverKey);

  const since = new Date(Date.now() - DAYS_BACK * 86_400_000).toISOString().slice(0, 10);
  const summary: Record<string, Record<string, number>> = {};

  for (const [partner, campaignId] of Object.entries(PROGRAMS)) {
    summary[partner] = {};
    // Try with the profit field first; fall back if the API doesn't know it.
    let fields = ["action_id", "sub_id", "state", "price_eur", "paid_profit_eur"];

    for (let offset = 0; ; offset += PAGE_SIZE) {
      let rows: Row[];
      try {
        rows = await fetchPage(token, campaignId, since, offset, fields);
      } catch (error) {
        if (fields.includes("paid_profit_eur")) {
          fields = ["action_id", "sub_id", "state", "price_eur"];
          rows = await fetchPage(token, campaignId, since, offset, fields);
        } else {
          throw error;
        }
      }

      for (const row of rows) {
        // Travelpayouts may add its own marker after a dot: "itabc123.xyz".
        const subId = String(row.sub_id ?? "").split(".")[0];
        if (!/^it[a-z0-9]{8,16}$/.test(subId) || !row.action_id) continue;

        const { data, error } = await supabase.rpc("record_partner_booking", {
          p_sub_id: subId,
          p_action_id: String(row.action_id),
          p_partner: partner,
          p_state: String(row.state ?? ""),
          p_price_eur: Number(row.price_eur ?? 0),
          p_profit_eur: Number(row.paid_profit_eur ?? 0),
        });

        const result = error ? "error" : String(data);
        summary[partner][result] = (summary[partner][result] ?? 0) + 1;
        if (error) console.error("record_partner_booking failed:", error.message);
      }

      if (rows.length < PAGE_SIZE) break;
    }
  }

  console.log("sync-bookings summary:", JSON.stringify(summary));
  return Response.json({ since, summary });
});
