import { useEffect, useState } from 'react';

export default function Dashboard() {
  const [rows, setRows] = useState([]);
  const [insights, setInsights] = useState(null);

  useEffect(()=> {
    fetch('/api/weather/logs')
      .then(r=>r.json()).then(setRows).catch(console.error);
    fetch('/api/weather/insights')
      .then(r=>r.json()).then(setInsights).catch(console.error);
  },[]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="grid grid-cols-3 gap-4 mt-4">
        <div className="card">Temp: {rows[0]?.temperature ?? '—'}</div>
        <div className="card">Hum: {rows[0]?.humidity ?? '—'}</div>
        <div className="card">Wind: {rows[0]?.windspeed ?? '—'}</div>
      </div>

      <h2 className="mt-6">Insights</h2>
      <pre>{JSON.stringify(insights, null, 2)}</pre>
    </div>
  );
}
