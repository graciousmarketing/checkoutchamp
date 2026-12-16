const fallbackBookingUrl = "https://calendly.com/sam-doomra/30min";

export const dynamic = "force-dynamic";

export function GET() {
  const configuredUrl =
    process.env.NEXT_PUBLIC_BOOKING_URL?.trim() || fallbackBookingUrl;

  let destination: URL;
  try {
    destination = new URL(configuredUrl);
  } catch {
    return new Response("NEXT_PUBLIC_BOOKING_URL must be a valid HTTPS URL.", {
      status: 500,
    });
  }

  if (destination.protocol !== "https:") {
    return new Response("NEXT_PUBLIC_BOOKING_URL must be a valid HTTPS URL.", {
      status: 500,
    });
  }

  return Response.redirect(destination, 302);
}
