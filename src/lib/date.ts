const DAY_IN_MS = 1000 * 60 * 60 * 24;

export function formatDaysAgo(date: string) {
  const eventDate = new Date(`${date}T00:00:00`);

  const today = new Date();

  today.setHours(0, 0, 0, 0);

  const days = Math.round((today.getTime() - eventDate.getTime()) / DAY_IN_MS);

  if (days <= 0) return "hoje";
  if (days === 1) return "ontem";

  return `há ${days} dias`;
}
