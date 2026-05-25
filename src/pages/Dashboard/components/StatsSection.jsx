import { Table } from "react-bootstrap";

const StatsSection = ({ provinsiData }) => {
  const topProvinsi = [...provinsiData]
    .sort((a, b) => (b.kasusPosi ?? 0) - (a.kasusPosi ?? 0))
    .slice(0, 5);

  const format = (n) => n?.toLocaleString("id-ID") || "N/A";

  return (
    <div className="mt-10 bg-white/10 backdrop-blur-md rounded-xl p-6 text-white">
      <h2 className="text-2xl font-semibold mb-6">
         5 Provinsi dengan Kasus Tertinggi
      </h2>

      <Table
        striped
        bordered
        hover
        variant="dark"
        className="rounded-lg overflow-hidden"
      >
        <thead>
          <tr>
            <th>Provinsi</th>
            <th>Positif</th>
            <th>Sembuh</th>
            <th>Meninggal</th>
          </tr>
        </thead>

        <tbody>
          {topProvinsi.map((p, i) => (
            <tr key={i}>
              <td>{p.provinsi}</td>
              <td>{format(p.kasusPosi)}</td>
              <td>{format(p.kasusSemb)}</td>
              <td>{format(p.kasusMeni)}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default StatsSection;
