import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import Footer from "../../components/Footer";
import { useCovidData } from "../../hooks/useCovidData";
import LoadingSpinner from "../Dashboard/components/LoadingSpinner";
import ErrorMessage from "../Dashboard/components/ErrorMessage";

const Business = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const { loading, error, newsData, lastUpdated, refetch } = useCovidData();

  const businessNews = newsData["BUSINESS"] || [];

  const filteredNews = searchQuery
    ? businessNews.filter(
        (news) =>
          news.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          news.content.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : businessNews;

  const totalArticles = Object.values(newsData).reduce(
    (acc, curr) => acc + curr.length,
    0
  );

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={refetch} />;

  return (
    <div>
      <Navbar />

      <div className="max-w-[1400px] mx-auto px-5">
        <div className="flex gap-8 mt-8">

          <Sidebar />

          <div className="flex-1">

            <div className="bg-gradient-to-r from-[#1a1a2e] to-[#16213e] rounded-xl p-8 text-white mb-8">
              <h1 className="text-3xl font-bold mb-2">
                Business News
              </h1>

              <p className="opacity-90 mb-5">
                Dampak ekonomi dan pemulihan sektor bisnis pasca-pandemi
              </p>

              <input
                type="text"
                placeholder="Cari berita bisnis..."
                className="bg-white text-black rounded-full px-5 py-3 w-full max-w-md text-sm outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <h2 className="text-2xl font-semibold mb-5 text-[#1a1a2e]">
              Berita Bisnis {filteredNews.length > 0 ? `(${filteredNews.length})` : ""}
            </h2>

            {filteredNews.length > 0 ? (
              <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-5">

                {filteredNews.map((news, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-xl p-5 border border-gray-200 cursor-pointer transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                    onClick={() =>
                      navigate(`/article/${idx}`, {
                        state: { article: { ...news, category: "BUSINESS" } },
                      })
                    }
                  >
                    <h3 className="text-lg font-semibold mb-2 leading-snug">
                      {news.title}
                    </h3>

                    <p className="text-gray-500 text-sm">
                      {news.content.substring(0, 120)}...
                    </p>

                    <div className="text-sm text-gray-500 flex gap-2 mt-4">
                      <span>{news.date}</span>
                      <span>•</span>
                      <span>{news.source || news.author}</span>
                    </div>
                  </div>
                ))}

              </div>
            ) : (
              <div className="text-center p-16 text-gray-500 bg-gray-100 rounded-xl">
                Tidak ada berita untuk "{searchQuery}" di kategori Bisnis
              </div>
            )}

          </div>
        </div>
      </div>

      <Footer lastUpdated={lastUpdated} articleCount={totalArticles} />
    </div>
  );
};

export default Business;