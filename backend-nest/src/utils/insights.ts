export function simpleInsights(rows: any[]) {
  if (rows.length===0) return { message: "no data" };
  const temps = rows.map(r => r.temperature);
  const avg = temps.reduce((a,b)=>a+b,0)/temps.length;
  const trend = temps[0] > temps[temps.length-1] ? 'rising' : 'falling';
  return {
    average_temperature: avg,
    trend,
    note: avg > 30 ? 'hot' : avg < 15 ? 'cold' : 'mild'
  };
}
