import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const categories = [
    { name: "WORLD", path: "/world" },
    { name: "NATIONAL", path: "/national" },
    { name: "POLITICS", path: "/politics" },
    { name: "BUSINESS", path: "/business" },
    { name: "HEALTH", path: "/health" },
  ];

  return (
    <div className="w-[250px] bg-gray-100 p-5 rounded-xl border border-gray-200 sticky top-[100px] h-fit">

      <div className="text-lg font-bold text-[#1a1a2e] mb-5 pb-2 border-b-2 border-gray-200">
        Kategori Berita
      </div>

      {categories.map((cat) => {
        const isActive = location.pathname === cat.path;

        return (
          <div
            key={cat.path}
            onClick={() => navigate(cat.path)}
            className={`px-4 py-3 mb-1 rounded-lg cursor-pointer flex items-center gap-2 transition
            ${
              isActive
                ? "bg-red-500 text-white"
                : "text-gray-600 hover:bg-gray-200"
            }`}
          >
            {cat.name}
          </div>
        );
      })}
    </div>
  );
};

export default Sidebar;