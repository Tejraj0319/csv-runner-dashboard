
"use client";

import { Card } from "@/components/ui/card";
import Charts from "./Charts";

export default function Dashboard({ data }) {
  if (!data || data.length === 0) return null;

  // --- Overall Metrics ---
  const milesArray = data.map((d) => d.miles);
  const totalMiles = milesArray.reduce((sum, m) => sum + m, 0);
  const avgMiles = (totalMiles / milesArray.length).toFixed(2);
  const minMiles = Math.min(...milesArray);
  const maxMiles = Math.max(...milesArray);

  // --- Per-Person Metrics ---
  const perPerson = {};
  data.forEach((d) => {
    if (!perPerson[d.person]) perPerson[d.person] = [];
    perPerson[d.person].push(d.miles);
  });

  const perPersonStats = Object.entries(perPerson).map(([person, miles]) => {
    const total = miles.reduce((sum, m) => sum + m, 0);
    const avg = (total / miles.length).toFixed(2);
    const min = Math.min(...miles);
    const max = Math.max(...miles);
    return { person, total, avg, min, max };
  });

  return (
    <div className="space-y-6 w-full max-w-3xl mx-auto">
      {/* Overall Metrics */}
      <Card className="p-4">
        <h2 className="text-lg font-semibold mb-2">Overall Metrics</h2>
        <div className="grid grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-sm font-medium">Average</p>
            <p className="text-xl font-bold">{avgMiles}</p>
          </div>
          <div>
            <p className="text-sm font-medium">Min</p>
            <p className="text-xl font-bold">{minMiles}</p>
          </div>
          <div>
            <p className="text-sm font-medium">Max</p>
            <p className="text-xl font-bold">{maxMiles}</p>
          </div>
          <div>
            <p className="text-sm font-medium">Total</p>
            <p className="text-xl font-bold">{totalMiles}</p>
          </div>
        </div>
      </Card>

      {/* Per-Person Metrics Table */}
      <Card className="p-4">
        <h2 className="text-lg font-semibold mb-3">Per-Person Stats</h2>
        <table className="w-full text-center border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">Person</th>
              <th className="p-2 border">Average</th>
              <th className="p-2 border">Min</th>
              <th className="p-2 border">Max</th>
              <th className="p-2 border">Total</th>
            </tr>
          </thead>
          <tbody>
            {perPersonStats.map((p) => (
              <tr key={p.person}>
                <td className="p-2 border">{p.person}</td>
                <td className="p-2 border">{p.avg}</td>
                <td className="p-2 border">{p.min}</td>
                <td className="p-2 border">{p.max}</td>
                <td className="p-2 border">{p.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Chart */}
      <Card className="p-4">
        <h2 className="text-lg font-semibold mb-3">Miles by Person</h2>
        <Charts perPersonStats={perPersonStats} />
      </Card>
    </div>
  );
}
