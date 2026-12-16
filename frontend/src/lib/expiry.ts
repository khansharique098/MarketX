export function expiryCutoff(label: string) {
  const [day, month, year] = label.trim().toUpperCase().split(/\s+/);
  const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  const index = months.indexOf(month);
  if (index < 0 || !/^\d{2}$/.test(year)) return NaN;
  return Date.UTC(2000 + Number(year), index, Number(day), 10);
}
