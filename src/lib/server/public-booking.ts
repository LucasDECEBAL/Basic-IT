import "server-only";

import type { Booking } from "@/lib/bookings";
import { isBookingCancellable } from "@/lib/server/booking-store";

function maskEmail(email: string) {
  const separator = email.lastIndexOf("@");
  if (separator <= 0 || separator === email.length - 1) return "***";
  return `${email.slice(0, 1)}***@${email.slice(separator + 1)}`;
}

export type PublicBooking = Pick<
  Booking,
  | "id"
  | "code"
  | "status"
  | "course"
  | "coach"
  | "dateIso"
  | "dateLong"
  | "time"
  | "price"
  | "name"
  | "email"
> & {
  cancellable: boolean;
};

export function toPublicBooking(booking: Booking): PublicBooking {
  return {
    id: booking.id,
    code: booking.code,
    status: booking.status,
    course: booking.course,
    coach: booking.coach,
    dateIso: booking.dateIso,
    dateLong: booking.dateLong,
    time: booking.time,
    price: booking.price,
    name: booking.name,
    email: maskEmail(booking.email),
    cancellable: isBookingCancellable(booking),
  };
}
