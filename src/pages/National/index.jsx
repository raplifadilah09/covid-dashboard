import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import Footer from "../../components/Footer";
import { useCovidData } from "../../hooks/useCovidData";
import LoadingSpinner from "../Dashboard/components/LoadingSpinner";
import ErrorMessage from "../Dashboard/components/ErrorMessage";

const National = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const { loading, error, indonesiaData, newsData, lastUpdated, refetch } =
    useCovidData();

  const format = (n) => (n ? n.toLocaleString("id-ID") : "0");

  const news = (newsData?.NATIONAL || []).filter(
    (n) =>
      !search ||
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.content.toLowerCase().includes(search.toLowerCase()),
  );

  const totalArticles = Object.values(newsData).reduce(
    (a, b) => a + b.length,
    0,
  );

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={refetch} />;

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto px-5 mt-8 flex gap-8">
        <Sidebar />

        <div className="flex-1">
          {/* HEADER */}
          <div className="bg-gradient-to-r from-gray-900 to-blue-900 rounded-xl p-8 text-white mb-8">
            <h1 className="text-3xl font-bold mb-2">National News</h1>

            <p className="mb-4 opacity-90">
              Perkembangan COVID-19 di Indonesia:{" "}
              {format(indonesiaData?.confirmed)} total kasus
            </p>

            <input
              className="px-5 py-2 rounded-full text-black w-full max-w-sm"
              placeholder="Cari berita nasional..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* STATS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-8">
            {[
              ["Total Kasus", indonesiaData?.confirmed, "text-red-500"],
              ["Sembuh", indonesiaData?.recovered, "text-green-500"],
              ["Meninggal", indonesiaData?.deaths, "text-blue-500"],
              ["Kasus Aktif", indonesiaData?.active, "text-yellow-500"],
            ].map(([t, v, c], i) => (
              <div key={i} className="bg-gray-100 p-5 rounded-xl text-center">
                <p className="text-gray-500">{t}</p>
                <h2 className={`text-xl font-bold ${c}`}>{format(v)}</h2>
              </div>
            ))}
          </div>

          {/* NEWS */}
          <h2 className="text-xl font-semibold mb-5">
            Berita Nasional {news.length ? `(${news.length})` : ""}
          </h2>

          {news.length ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {news.map((n, i) => (
                <div
                  key={i}
                  onClick={() =>
                    navigate(`/article/${i}`, {
                      state: { article: { ...n, category: "NATIONAL" } },
                    })
                  }
                  className="bg-white p-5 rounded-xl border hover:shadow-lg cursor-pointer"
                >
                  <h3 className="font-semibold mb-2">{n.title}</h3>

                  <p className="text-sm text-gray-500">
                    {n.content.substring(0, 120)}...
                  </p>

                  <div className="flex gap-2 text-xs text-gray-400 mt-3">
                    <span>{n.date}</span>
                    <span>•</span>
                    <span>{n.source || n.author}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center bg-gray-100 p-10 rounded-xl text-gray-500">
              Tidak ada berita untuk "{search}"
            </div>
          )}
        </div>
      </div>

      <Footer lastUpdated={lastUpdated} articleCount={totalArticles} />
    </>
  );
};

export default National;
