import React from "react";
import { Row, Col } from "react-bootstrap";

const HistoricalSection = ({ data }) => {
  if (!data || !data.cases) return null;

  const dates = Object.keys(data.cases).slice(-7);

  const historicalData = dates.map((date) => ({
    date,
    cases: data.cases[date],
    deaths: data.deaths[date],
    recovered: data.recovered[date],
  }));

  return (
    <div className="mt-12">

      <h3 className="text-2xl font-bold mb-6 text-gray-800">
        📅 Riwayat 7 Hari Terakhir
      </h3>

      <Row>
        {historicalData.map((day, idx) => (
          <Col key={idx} md={3} sm={6} className="mb-4">

            <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">

              <p className="text-sm text-gray-400 mb-2">
                {new Date(day.date).toLocaleDateString("id-ID")}
              </p>

              <div className="space-y-1 text-sm">

                <div className="flex justify-between">
                  <span className="text-gray-500">Kasus</span>
                  <span className="font-semibold text-red-500">
                    {day.cases.toLocaleString("id-ID")}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Sembuh</span>
                  <span className="font-semibold text-green-500">
                    {day.recovered?.toLocaleString("id-ID") || "N/A"}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Meninggal</span>
                  <span className="font-semibold text-gray-700">
                    {day.deaths.toLocaleString("id-ID")}
                  </span>
                </div>

              </div>

            </div>

          </Col>
        ))}
      </Row>

    </div>
  );
};

export default HistoricalSection;