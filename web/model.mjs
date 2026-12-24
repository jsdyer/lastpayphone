export const ratio = (value, start) => Math.round((value * 100) / start);
export function wall(rows, year, mode) {
  const row = rows.find((r) => r[0] === year);
  const key = mode === "count" ? 1 : 5;
  return { row, value: row[key], lit: ratio(row[key], rows[0][key]), key };
}
