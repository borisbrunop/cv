import { format, parseISO } from "date-fns";

export function formatDateRange(
  startDate: string,
  endDate: string | null
): string {
  const start = format(parseISO(startDate), "MMM yyyy");
  const end = endDate ? format(parseISO(endDate), "MMM yyyy") : "Present";
  return `${start} — ${end}`;
}
