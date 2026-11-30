import { isAdminRequest } from "@/lib/server/admin-auth";
import { listBookings } from "@/lib/server/booking-store";
import { NO_STORE_HEADERS, bookingErrorResponse, unauthorizedResponse } from "@/lib/server/http";
import { studioDateTime } from "@/lib/sessions";
import type { Booking } from "@/lib/bookings";

const COLUMNS = [
  "id",
  "code",
  "dateIso",
  "dateLong",
  "time",
  "course",
  "coach",
  "duration",
  "price",
  "name",
  "email",
  "phone",
  "status",
  "createdAt",
  "updatedAt",
] as const satisfies readonly (keyof Booking)[];

function csvCell(value: string | number) {
  const text = String(value);
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function csvRow(booking: Booking) {
  return COLUMNS.map((column) => csvCell(booking[column])).join(",");
}

export async function GET() {
  if (!(await isAdminRequest())) return unauthorizedResponse();

  try {
    const bookings = await listBookings();
    const rows = [
      COLUMNS.join(","),
      ...[...bookings]
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .map(csvRow),
    ];
    const csv = `\uFEFF${rows.join("\r\n")}\r\n`;
    const date = studioDateTime().slice(0, 10);

    return new Response(csv, {
      headers: {
        ...NO_STORE_HEADERS,
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="reservations-basic-it-${date}.csv"`,
      },
    });
  } catch (error) {
    return bookingErrorResponse(error);
  }
}
