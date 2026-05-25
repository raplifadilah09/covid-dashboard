import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from "recharts";

const ChartPage = () => {
  const [trendData, setTrendData] = useState([]);
  const [countryData, setCountryData] = useState([]);

  // TREND 30 HARI
  useEffect(() => {
    fetch("https://disease.sh/v3/covid-19/historical/all?lastdays=30")
      .then((res) => res.json())
      .then((data) => {
        const formatted = Object.keys(data.cases).map((date) => ({
          date,
          cases: data.cases[date],
        }));

        setTrendData(formatted);
      });
  }, []);

  // PERBANDINGAN NEGARA
  useEffect(() => {
    fetch("https://disease.sh/v3/covid-19/countries")
      .then((res) => res.json())
      .then((data) => {
        const countries = data.slice(0, 6).map((c) => ({
          country: c.country,
          cases: c.cases,
        }));

        setCountryData(countries);
      });
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-8">COVID Analytics Dashboard</h1>

      {/* TREND 30 HARI */}

      <div className="bg-white p-8 rounded-xl mb-10 shadow">
        <h2 className="text-xl font-semibold mb-6">Trend Kasus 30 Hari</h2>

        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={trendData}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="cases"
              stroke="#e63946"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* PERBANDINGAN NEGARA */}

      <div className="bg-white p-8 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-6">Perbandingan Negara</h2>

        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={countryData}>
            <XAxis dataKey="country" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="cases" fill="#457b9d" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ChartPage;
