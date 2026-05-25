import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "World", path: "/world" },
    { name: "National", path: "/national" },
    { name: "Politics", path: "/politics" },
    { name: "Business", path: "/business" },
    { name: "Health", path: "/health" },
  ];

  const handleNavigate = (path) => {
    navigate(path);
    setMenuOpen(false);
  };

  return (
    <>
      {/* Navbar */}
      <div className="bg-gradient-to-r from-[#1a1a2e] to-[#16213e] px-8 py-4 flex justify-between items-center text-white sticky top-0 z-50 shadow-lg">

        <div
          onClick={() => navigate("/")}
          className="text-2xl font-bold cursor-pointer tracking-tight"
        >
          COVID-19 NEWS
        </div>

        <div className="flex items-center gap-5">
          <div className="text-gray-300 text-sm">{today}</div>

          <div
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex flex-col justify-between w-7 h-5 cursor-pointer"
          >
            <span className="h-[3px] bg-white rounded"></span>
            <span className="h-[3px] bg-white rounded"></span>
            <span className="h-[3px] bg-white rounded"></span>
          </div>
        </div>
      </div>

      {/* Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Dropdown */}
      {menuOpen && (
        <div className="absolute right-8 top-[70px] bg-white rounded-lg shadow-xl py-2 min-w-[200px] z-50">

          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;

            return (
              <div
                key={item.path}
                onClick={() => handleNavigate(item.path)}
                className={`px-5 py-3 cursor-pointer transition
                ${
                  isActive
                    ? "bg-red-500 text-white"
                    : "text-gray-700 hover:bg-gray-100 hover:text-red-500"
                }`}
              >
                {item.name}
              </div>
            );
          })}
        </div>
      )}
    </>
  );
};

export default Navbar;