import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import Footer from "../../components/Footer";
import { useCovidData } from "../../hooks/useCovidData";
import LoadingSpinner from "../Dashboard/components/LoadingSpinner";

const Home = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const {
    loading,
    refreshing,
    error,
    
    indonesiaData,
    newsData,
    lastUpdated,
    refetch,
    backgroundRefresh,
  } = useCovidData();

  useEffect(() => {
    const i = setInterval(backgroundRefresh, 300000);
    return () => clearInterval(i);
  }, [backgroundRefresh]);

  const format = (n) => (n ? n.toLocaleString("id-ID") : "0");

  const articles = Object.entries(newsData).flatMap(([c, a]) =>
    a.map((n) => ({ ...n, category: c }))
  );

  const news = search
    ? articles.filter(
        (n) =>
          n.title.toLowerCase().includes(search.toLowerCase()) ||
          n.content.toLowerCase().includes(search.toLowerCase())
      )
    : articles.slice(0, 12);

  if (loading) return <LoadingSpinner />;

  if (error)
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="bg-gray-100 p-8 rounded-xl text-center shadow">
          <p className="text-red-500 mb-4">{error}</p>
          <button
            onClick={refetch}
            className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Retry
          </button>
        </div>
      </div>
    );

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 mt-8 flex gap-8">
        <Sidebar />

        <div className="flex-1">

          {/* HERO */}
          <div className="bg-gradient-to-r from-gray-900 to-blue-900 rounded-2xl p-10 text-white text-center mb-10 shadow-lg">

            <h1 className="text-4xl font-bold mb-4">
              COVID-19 
            </h1>

            <div className="flex gap-3 justify-center mt-4">
              <input
                className="w-full max-w-xl px-6 py-3 rounded-full text-black outline-none"
                placeholder="Cari berita..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <Link
                to="/charts"
                className="bg-red-500 px-6 py-3 rounded-lg hover:bg-red-600 transition"
              >
                Analytics
              </Link>
            </div>

            {refreshing && (
              <p className="text-sm mt-3 opacity-70">
                Updating data...
              </p>
            )}
          </div>

          {/* STATS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">

            {[
              ["Kasus", indonesiaData?.confirmed, "text-red-500"],
              ["Sembuh", indonesiaData?.recovered, "text-green-500"],
              ["Meninggal", indonesiaData?.deaths, "text-blue-500"],
              ["Aktif", indonesiaData?.active, "text-yellow-500"],
            ].map(([t, v, c], i) => (

              <div
                key={i}
                className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition text-center"
              >
                <p className="text-gray-500 text-sm">{t}</p>
                <h2 className={`text-2xl font-bold mt-1 ${c}`}>
                  {format(v)}
                </h2>
              </div>

            ))}

          </div>

          {/* NEWS */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {news.map((n, i) => (

              <div
                key={i}
                onClick={() =>
                  navigate(`/article/${i}`, { state: { article: n } })
                }
                className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition cursor-pointer"
              >

                <p className="text-red-500 text-xs font-semibold uppercase">
                  {n.category}
                </p>

                <h3 className="font-semibold mt-2 mb-2 line-clamp-2">
                  {n.title}
                </h3>

                <p className="text-sm text-gray-500 line-clamp-3">
                  {n.content.substring(0, 100)}...
                </p>

                <div className="flex gap-3 text-xs text-gray-400 mt-4">
                  <span>{n.date}</span>
                  <span>•</span>
                  <span>{n.source}</span>
                </div>

              </div>

            ))}

          </div>

        </div>
      </div>

      <Footer
        lastUpdated={lastUpdated}
        articleCount={articles.length}
      />
    </>
  );
};

export default Home;