import React from "react";
import { Row, Col } from "react-bootstrap";

const RecentSection = ({ data = [] }) => {
  const format = (n) => (n || n === 0 ? n.toLocaleString("id-ID") : "N/A");

  if (!data.length) return null;

  return (
    <div className="mt-5">
      <h2 className="text-white fw-semibold mb-4">Riwayat 7 Hari Terakhir</h2>

      <Row className="g-4">
        {data.map((d, i) => (
          <Col lg={3} md={4} sm={6} key={i}>
            <div className="bg-white rounded-3 p-3 shadow-sm h-100 recent-card">
              <div className="fw-semibold border-bottom pb-2 mb-2">
                {d.date || "Tidak diketahui"}
              </div>

              <div className="d-flex justify-content-between">
                <span>Kasus</span>
                <span className="fw-semibold text-primary">
                  {format(d.cases)}
                </span>
              </div>

              <div className="d-flex justify-content-between">
                <span>Sembuh</span>
                <span className="fw-semibold text-success">
                  {format(d.recovered)}
                </span>
              </div>

              <div className="d-flex justify-content-between">
                <span>Meninggal</span>
                <span className="fw-semibold text-danger">
                  {format(d.deaths)}
                </span>
              </div>
            </div>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default RecentSection;
