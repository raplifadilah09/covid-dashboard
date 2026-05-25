import { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { useCovidData } from "../../hooks/useCovidData";
import LoadingSpinner from "./components/LoadingSpinner";
import ErrorMessage from "./components/ErrorMessage";
import "react-tooltip/dist/react-tooltip.css";

const categories = [
  "WORLD",
  "POLITICS",
  "NATIONAL",
  "BUSINESS",
  "OPINION",
  "TECH",
  "SCIENCE",
  "LIFESTYLE",
  "ENTERTAINMENT",
  "HEALTH",
  "TRAVEL",
];

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("trending");
  const [activeCategory, setActiveCategory] = useState("WORLD");
    
  const [selectedNews, setSelectedNews] = useState(null);
  const [showStats, setShowStats] = useState(true);

  const {
    loading,
    error,
    indonesiaData,
    globalData,
    newsData,
    lastUpdated,
    refetch,
  } = useCovidData();

  const format = (n) => n?.toLocaleString("id-ID") || "0";

  const filteredNews =
    newsData[activeCategory]?.filter(
      (n) =>
        n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        n.content.toLowerCase().includes(searchQuery.toLowerCase()),
    ) || [];

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={refetch} />;

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <Container className="max-w-7xl">
        {/* Top Bar */}
        <div className="flex justify-between items-center bg-slate-900 text-white p-4 rounded-xl mt-6 mb-6">
          <div>{new Date().toLocaleDateString()}</div>

          <input
            className="bg-slate-800 px-4 py-2 rounded-full w-72 outline-none"
            placeholder="Search news..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Logo */}
        <h1
          className="text-4xl font-extrabold text-center mb-8 cursor-pointer bg-gradient-to-r from-slate-900 to-red-500 bg-clip-text text-transparent"
          onClick={() => setActiveCategory("WORLD")}
        >
          COVID-19 
        </h1>

        {/* Category Navigation */}
        <div className="flex gap-4 flex-wrap justify-center bg-gray-100 p-3 rounded-full mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1 rounded-full font-semibold text-sm transition ${
                activeCategory === cat
                  ? "bg-red-500 text-white"
                  : "text-gray-600 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Stats */}
        {showStats && (
          <div className="bg-white border rounded-2xl p-6 shadow-sm mb-10">
            <h3 className="font-bold mb-4">Ringkasan COVID-19 Indonesia</h3>

            <table className="w-full text-center">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th></th>
                  <th>Total Kasus</th>
                  <th>Sembuh</th>
                  <th>Meninggal</th>
                </tr>
              </thead>

              <tbody>
                <tr className="border-b">
                  <td className="font-bold">Indonesia</td>
                  <td className="text-red-500 font-bold">
                    {format(indonesiaData?.confirmed)}
                  </td>
                  <td className="text-green-500 font-bold">
                    {format(indonesiaData?.recovered)}
                  </td>
                  <td className="text-blue-500 font-bold">
                    {format(indonesiaData?.deaths)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* News */}
        <Row>
          {filteredNews.map((news, i) => (
            <Col md={6} lg={4} key={i}>
              <div
                className="bg-white border rounded-xl p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition cursor-pointer h-full"
                onClick={() => setSelectedNews(news)}
              >
                <h4 className="font-semibold mb-3">{news.title}</h4>

                <p className="text-gray-600 mb-4">
                  {news.content.substring(0, 120)}...
                </p>

                <div className="text-sm text-gray-500 flex gap-2 border-t pt-3">
                  <span>{news.date}</span>
                  <span>•</span>
                  <span>{news.source || news.author}</span>
                </div>
              </div>
            </Col>
          ))}
        </Row>

        {/* Footer */}
        <div className="text-center text-gray-500 mt-16 pb-10 text-sm">
          © 2024 COVID-19 | Last update: {lastUpdated}
        </div>
      </Container>
    </div>
  );
};

export default Dashboard;
