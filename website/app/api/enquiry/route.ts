const need = ["name", "email", "phone", "country", "residence", "contact", "message"] as const;

// Forwards a validated enquiry to ENQUIRY_WEBHOOK_URL. Without it the form reports an error instead of pretending to send.
export async function POST(req: Request) {
  const data = await req.json().catch(() => null);
  if (!data || need.some((k) => typeof data[k] !== "string" || !data[k].trim() || data[k].length > 2000) || !/^\S+@\S+\.\S+$/.test(data.email)) {
    return Response.json({ error: "Please check the form and try again." }, { status: 400 });
  }
  const url = process.env.ENQUIRY_WEBHOOK_URL;
  if (!url) return Response.json({ error: "Enquiries are not connected yet. Please contact us another way." }, { status: 503 });
  const r = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(Object.fromEntries([...need, "topic"].map((k) => [k, String(data[k] ?? "").trim()]))) }).catch(() => null);
  return r?.ok ? Response.json({ ok: true }) : Response.json({ error: "We could not send your enquiry. Please try again shortly." }, { status: 502 });
}
