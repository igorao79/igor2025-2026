// Snapshot of the original site's contribution calendar. The historical
// "commits" counter included every contribution, including issues and PRs.
const counts = [12, 72, 153, 73, 110, 71, 57, 60, 280, 67, 141, 290];
const months = [
  "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
  "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь",
];

export const legacy = {
  year: 2025,
  total: counts.reduce((sum, n) => sum + n, 0),
  breakdown: counts.map((commits, i) => ({ month: months[i], commits })),
};
