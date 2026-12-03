export const todayInMorocco = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Casablanca', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
export function validDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const time = Date.parse(`${value}T12:00:00Z`);
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value;
}
function shiftDate(value: string, days: number): string {
  const date = new Date(`${value}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}
export function stayNights(arrival: string, departure: string): number | null {
  if (!validDate(arrival) || !validDate(departure)) return null;
  const nights = (Date.parse(`${departure}T12:00:00Z`) - Date.parse(`${arrival}T12:00:00Z`)) / 86400000;
  return nights > 0 ? nights : null;
}
export function stayDateBounds(arrival = '', today = todayInMorocco()) {
  const horizon = new Date(`${today}T12:00:00Z`);
  horizon.setUTCFullYear(horizon.getUTCFullYear() + 2);
  const latestDeparture = horizon.toISOString().slice(0, 10);
  const hasArrival = validDate(arrival) && arrival >= today && arrival < latestDeparture;
  return {
    earliestArrival: today,
    latestArrival: shiftDate(latestDeparture, -1),
    earliestDeparture: shiftDate(hasArrival ? arrival : today, 1),
    latestDeparture: hasArrival ? [shiftDate(arrival, 60), latestDeparture].sort()[0] : latestDeparture,
  };
}
export function validStay(arrival: string, departure: string, today = todayInMorocco()): boolean {
  const nights = stayNights(arrival, departure);
  if (nights === null || nights > 60) return false;
  const bounds = stayDateBounds(arrival, today);
  return arrival >= bounds.earliestArrival && arrival <= bounds.latestArrival && departure <= bounds.latestDeparture;
}
