import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import Footer from "../../components/Footer";
import { useCovidData } from "../../hooks/useCovidData";

const ArticleDetail = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { article } = state || {};
  const { lastUpdated, newsData } = useCovidData();

  const totalArticles = Object.values(newsData).reduce(
    (a, b) => a + b.length,
    0,
  );

  if (!article)
    return (
      <>
        <Navbar />
        <div className="text-center py-24">
          <h2 className="text-2xl font-semibold">Artikel tidak ditemukan</h2>

          <button
            onClick={() => navigate("/")}
            className="mt-5 bg-red-500 text-white px-6 py-2 rounded"
          >
            Kembali ke Home
          </button>
        </div>

        <Footer lastUpdated={lastUpdated} articleCount={totalArticles} />
      </>
    );

  return (
    <>
      <Navbar />

      <div className="max-w-3xl mx-auto px-5 py-10">
        <button onClick={() => navigate(-1)} className="text-red-500 mb-5">
          ← Kembali
        </button>

        <p className="text-red-500 text-sm font-semibold uppercase mb-2">
          {article.category}
        </p>

        <h1 className="text-4xl font-bold mb-6">{article.title}</h1>

        <div className="flex gap-3 text-sm text-gray-500 mb-8 border-b pb-4">
          <span>{article.date}</span>
          <span>•</span>
          <span>{article.source || article.author}</span>
        </div>

        <div className="text-lg leading-relaxed text-gray-700 space-y-4">
          <p>{article.content}</p>
          <p>{article.content}</p>
        </div>
      </div>

      <Footer lastUpdated={lastUpdated} articleCount={totalArticles} />
    </>
  );
};

export default ArticleDetail;
