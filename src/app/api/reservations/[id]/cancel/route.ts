import { NextResponse } from "next/server";
import { cancelBooking } from "@/lib/server/booking-store";
import { NO_STORE_HEADERS, bookingErrorResponse } from "@/lib/server/http";
import { toPublicBooking } from "@/lib/server/public-booking";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    // L'UUID de réservation sert de jeton d'accès non devinable : seules les
    // personnes qui possèdent le lien de réservation peuvent déclencher l'annulation.
    const booking = await cancelBooking(id);
    return NextResponse.json(
      { booking: toPublicBooking(booking) },
      { headers: NO_STORE_HEADERS },
    );
  } catch (error) {
    return bookingErrorResponse(error);
  }
}
