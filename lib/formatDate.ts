export function formatDateISO(date?: string | Date | null) {
  if (date == null || date === '') return '';
  const d = date instanceof Date ? date : new Date(String(date));
  if (Number.isNaN(d.getTime())) return '';
  return new Intl.DateTimeFormat('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' }).format(d);
}

export default formatDateISO;
