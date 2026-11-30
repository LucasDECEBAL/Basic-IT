export type FormatKey = "force" | "cardio" | "mobilite";

export type Format = {
  key: FormatKey;
  name: string;
  short: string;
  coach: string;
  duration: number;
  description: string;
  days: string;
  intensity: string;
  image: string;
};

export const FORMATS: Record<FormatKey, Format> = {
  force: {
    key: "force",
    name: "Force & Posture",
    short: "Force",
    coach: "Camille Roux",
    duration: 50,
    description:
      "Construire une force utile, loin des charges inutiles. Gainage, tirage, posture : on corrige le mouvement avant d'ajouter du poids.",
    days: "Lundi, mercredi, vendredi",
    intensity: "Soutenue",
    image: "/photos/force.jpg",
  },
  cardio: {
    key: "cardio",
    name: "HIIT Précision",
    short: "Cardio",
    coach: "Malik Haddad",
    duration: 50,
    description:
      "Des intervalles courts, une exécution nette. Le cardio le plus efficace est celui qu'on peut répéter sans se blesser.",
    days: "Mardi, jeudi, samedi",
    intensity: "Intense",
    image: "/photos/hiit.jpg",
  },
  mobilite: {
    key: "mobilite",
    name: "Mobilité & Yoga Athlétique",
    short: "Mobilité",
    coach: "Inès Moreau",
    duration: 50,
    description:
      "Récupérer n'est pas s'arrêter. On ouvre les hanches, on libère les épaules, on gagne l'amplitude qui manque aux autres séances.",
    days: "Lundi, jeudi, dimanche",
    intensity: "Douce",
    image: "/photos/mobilite.jpg",
  },
};

export const SESSION_TEMPLATES: { time: string; format: FormatKey }[] = [
  { time: "07:15", format: "force" },
  { time: "08:15", format: "cardio" },
  { time: "12:15", format: "mobilite" },
  { time: "18:00", format: "force" },
  { time: "19:00", format: "cardio" },
  { time: "20:00", format: "mobilite" },
];

export const CAPACITY = 8;
export const PRICE = 25;

export const FILTERS: { key: "tous" | FormatKey; label: string }[] = [
  { key: "tous", label: "Tous" },
  { key: "force", label: "Force" },
  { key: "cardio", label: "Cardio" },
  { key: "mobilite", label: "Mobilité" },
];

export type Day = {
  iso: string;
  weekday: string;
  weekdayLong: string;
  day: number;
  month: string;
  closed: boolean;
};

export const STUDIO_TIME_ZONE = "Europe/Paris";
const studioClock = new Intl.DateTimeFormat("en-CA", {
  timeZone: STUDIO_TIME_ZONE,
  year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});

/** Comparable studio date/time, independent of visitor and server timezones. */
export function studioDateTime(now = new Date()) {
  const parts = Object.fromEntries(
    studioClock.formatToParts(now).map(({ type, value }) => [type, value]),
  );
  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`;
}

/** Saturday opening hours are 08:00–14:00; the studio closes on Sunday. */
export function isSessionScheduled(dateIso: string, time: string) {
  const weekday = new Date(`${dateIso}T12:00:00Z`).getUTCDay();
  return weekday !== 0 && (weekday !== 6 || (time >= "08:00" && time < "14:00"));
}

export function buildDays(now = new Date()): Day[] {
  const today = new Date(`${studioDateTime(now).slice(0, 10)}T12:00:00Z`);
  const days: Day[] = [];

  for (let i = 0; i < 7; i += 1) {
    const date = new Date(today.getTime() + i * 86_400_000);
    const weekdayLong = date.toLocaleDateString("fr-FR", { weekday: "long", timeZone: STUDIO_TIME_ZONE });
    days.push({
      iso: date.toISOString().slice(0, 10),
      weekday: date.toLocaleDateString("fr-FR", { weekday: "short", timeZone: STUDIO_TIME_ZONE }).replace(".", ""),
      weekdayLong: weekdayLong.charAt(0).toUpperCase() + weekdayLong.slice(1),
      day: date.getUTCDate(),
      month: date.toLocaleDateString("fr-FR", { month: "long", timeZone: STUDIO_TIME_ZONE }),
      closed: date.getUTCDay() === 0,
    });
  }

  return days;
}

/**
 * Demo occupancy baseline, derived from the date and the slot so a given
 * session keeps the same baseline when the seven-day window moves.
 */
export function demoBooked(dateIso: string, slotIndex: number): number {
  let hash = 7;
  for (const char of `${dateIso}:${slotIndex}`) {
    hash = (hash * 31 + char.charCodeAt(0)) % 997;
  }
  return hash % (CAPACITY + 1);
}

export type Slot = {
  id: string;
  dateIso: string;
  dateLong: string;
  time: string;
  format: FormatKey;
  name: string;
  coach: string;
  duration: number;
  remaining: number;
};
