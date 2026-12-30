export const firstYear = 2025;

export function archiveYears(today = new Date()) {
  const current = today.getUTCFullYear();
  return Array.from({ length: current - firstYear + 1 }, (_, i) => current - i);
}

export function validYear(input: string, today = new Date()) {
  const year = Number(input);
  if (!/^\d{4}$/.test(input) || year < firstYear || year > today.getUTCFullYear()) {
    return null;
  }
  return year;
}

const scenes = ["winter", "metropolis", "observatory"];

export function cover(year: number) {
  return scenes[(year - firstYear) % scenes.length];
}

export function coverTint(year: number) {
  const cycle = Math.floor((year - firstYear) / scenes.length);
  return (cycle * 97) % 360;
}

export const monthNames = [
  "Янв", "Фев", "Мар", "Апр", "Май", "Июн", "Июл", "Авг", "Сен", "Окт", "Ноя", "Дек",
];

export function daysOfYear(year: number) {
  const start = Date.UTC(year, 0, 1);
  const count = (Date.UTC(year + 1, 0, 1) - start) / 86400000;
  return Array.from({ length: count }, (_, day) => new Date(start + day * 86400000));
}
