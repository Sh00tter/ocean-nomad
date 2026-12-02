export const todayInMorocco = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Casablanca', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
export function validDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const time = Date.parse(`${value}T12:00:00Z`);
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value;
}
export function validStay(arrival: string, departure: string): boolean {
  if (!validDate(arrival) || !validDate(departure)) return false;
  const now = todayInMorocco();
  const nights = (Date.parse(`${departure}T12:00:00Z`) - Date.parse(`${arrival}T12:00:00Z`)) / 86400000;
  const horizon = new Date(`${now}T12:00:00Z`);
  horizon.setUTCFullYear(horizon.getUTCFullYear() + 2);
  return arrival >= now && departure <= horizon.toISOString().slice(0, 10) && nights >= 1 && nights <= 60;
}
