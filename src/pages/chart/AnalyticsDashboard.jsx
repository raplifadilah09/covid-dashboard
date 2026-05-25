import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const AnalyticsDashboard = () => {
  const [trend, setTrend] = useState([]);

  useEffect(() => {
    fetch("https://disease.sh/v3/covid-19/historical/all?lastdays=30")
      .then((res) => res.json())
      .then((data) => {
        const formatted = Object.keys(data.cases).map((date) => ({
          date,
          cases: data.cases[date],
        }));

        setTrend(formatted);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-8">COVID Analytics Dashboard</h1>

      <div className="bg-white rounded-xl p-6 shadow">
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={trend}>
            <XAxis dataKey="date" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="cases"
              stroke="#ef4444"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
