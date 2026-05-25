import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AnalyticsDashboard from "../pages/chart/AnalyticsDashboard";
import Home from '../pages/Home';
import Politics from '../pages/Politics';
import National from '../pages/National';
import Business from '../pages/Business';
import World from '../pages/World';
import Health from '../pages/Health';
import ArticleDetail from '../pages/ArticleDetail';
import Dashboard from '../pages/Dashboard';
import ChartsPage from "../pages/chart/ChartPage";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Charts Page */}
        <Route path="/charts" element={<ChartsPage />} />
        <Route path="/analytics" element={<AnalyticsDashboard />} />
        <Route path="/politics" element={<Politics />} />
        <Route path="/national" element={<National />} />
        <Route path="/business" element={<Business />} />
        <Route path="/world" element={<World />} />
        <Route path="/health" element={<Health />} />

        <Route path="/article/:id" element={<ArticleDetail />} />

      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;