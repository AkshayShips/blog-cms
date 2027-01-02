// Tells the browser whether this visitor must opt in before optional cookies
// (UK, EEA, Switzerland). Unknown countries are treated as opt-in.
const OPT_IN = new Set(
  "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH".split(" "),
);

export async function GET(request: Request) {
  const country = request.headers.get("x-vercel-ip-country");
  return Response.json(
    { optIn: !country || OPT_IN.has(country) },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
