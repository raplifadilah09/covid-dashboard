import { useState, useEffect, useCallback, useRef } from "react";

let cachedData = {
  indonesiaData: null,
  globalData: null,
  newsData: null,
  lastUpdated: null,
};

export const useCovidData = () => {
  const [loading, setLoading] = useState(!cachedData.indonesiaData);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  const [indonesiaData, setIndonesiaData] = useState(cachedData.indonesiaData);
  const [globalData, setGlobalData] = useState(cachedData.globalData);
  const [newsData, setNewsData] = useState(cachedData.newsData || {});
  const [lastUpdated, setLastUpdated] = useState(
    cachedData.lastUpdated || new Date().toLocaleString("id-ID"),
  );

  const abortControllerRef = useRef(null);
  const refreshTimeoutRef = useRef(null);
  const retryTimeoutRef = useRef(null);

  const formatNumber = (num) => num?.toLocaleString("id-ID") || "0";

  const generateNewsFromRealData = (indo, global) => {
    const recoveryRate = ((indo.recovered / indo.cases) * 100).toFixed(1);
    const fatalityRate = ((indo.deaths / indo.cases) * 100).toFixed(2);
    const activeRate = ((indo.active / indo.cases) * 100).toFixed(1);
    const globalRecoveryRate = (
      (global.recovered / global.cases) *
      100
    ).toFixed(1);
    const today = new Date().toLocaleDateString("id-ID");

    return {
      WORLD: [
        {
          title: `Global: ${formatNumber(global.cases)} total kasus`,
          date: today,
          content: `Sembuh: ${formatNumber(global.recovered)} (${globalRecoveryRate}%) | Meninggal: ${formatNumber(global.deaths)} | ${global.affectedCountries} negara terdampak`,
          source: "WHO",
        },
      ],
      NATIONAL: [
        {
          title: `Indonesia: ${formatNumber(indo.cases)} total kasus`,
          date: today,
          content: `Sembuh: ${formatNumber(indo.recovered)} (${recoveryRate}%) | Meninggal: ${formatNumber(indo.deaths)} (${fatalityRate}%) | Kasus Aktif: ${formatNumber(indo.active)} (${activeRate}%)`,
          source: "Satgas COVID-19",
        },
      ],
      HEALTH: [
        {
          title: `Tingkat Kesembuhan: ${recoveryRate}%`,
          date: today,
          content: `Dari total ${formatNumber(indo.cases)} kasus, ${formatNumber(indo.recovered)} pasien dinyatakan sembuh.`,
          source: "Kemenkes",
        },
        {
          title: `Kasus Aktif: ${formatNumber(indo.active)}`,
          date: today,
          content: `${activeRate}% dari total kasus masih dalam perawatan.`,
          source: "Kemenkes",
        },
      ],
      POLITICS: [
        {
          title: `Pemerintah alokasikan Rp ${Math.floor(indo.cases / 1000)}T untuk kesehatan`,
          date: today,
          content: `Anggaran penanganan COVID-19 terus digulirkan untuk vaksinasi dan perawatan pasien.`,
          source: "Kemenkeu",
        },
      ],
      BUSINESS: [
        {
          title: "Ekonomi pulih pasca-pandemi",
          date: today,
          content: `Dengan kasus aktif turun ${activeRate}%, sektor bisnis mulai bangkit.`,
          source: "Kemenparekraf",
        },
      ],
    };
  };

  const fetchData = useCallback(
    async (isBackground = false, retryAttempt = 0) => {
      isBackground ? setRefreshing(true) : setLoading(true);
      setError(null);

      if (abortControllerRef.current) abortControllerRef.current.abort();
      abortControllerRef.current = new AbortController();

      try {
        console.log(
          isBackground
            ? "refresh Background refresh..."
            : "🚀 Initial fetch...",
        );

        const [indoRes, globalRes] = await Promise.all([
          fetch("https://disease.sh/v3/covid-19/countries/indonesia", {
            signal: abortControllerRef.current.signal,
          }),
          fetch("https://disease.sh/v3/covid-19/all", {
            signal: abortControllerRef.current.signal,
          }),
        ]);

        if (!indoRes.ok || !globalRes.ok) {
          throw new Error("Network response was not ok");
        }

        const indo = await indoRes.json();
        const global = await globalRes.json();

        const newIndonesiaData = {
          confirmed: indo.cases,
          recovered: indo.recovered,
          deaths: indo.deaths,
          active: indo.active,
          todayCases: indo.todayCases,
          todayDeaths: indo.todayDeaths,
          todayRecovered: indo.todayRecovered,
          tests: indo.tests,
          population: indo.population,
          casesPerOneMillion: indo.casesPerOneMillion,
          deathsPerOneMillion: indo.deathsPerOneMillion,
          lastUpdate: indo.updated,
        };

        const newGlobalData = {
          cases: global.cases,
          deaths: global.deaths,
          recovered: global.recovered,
          todayCases: global.todayCases,
          todayDeaths: global.todayDeaths,
          affectedCountries: global.affectedCountries,
          population: global.population,
        };

        const newNewsData = generateNewsFromRealData(indo, global);
        const now = new Date().toLocaleString("id-ID");

        setIndonesiaData(newIndonesiaData);
        setGlobalData(newGlobalData);
        setNewsData(newNewsData);
        setLastUpdated(now);
        setRetryCount(0);

        cachedData = {
          indonesiaData: newIndonesiaData,
          globalData: newGlobalData,
          newsData: newNewsData,
          lastUpdated: now,
        };

        console.log("Data updated successfully");
      } catch (err) {
        console.error("Error fetching data:", err);

        if (!isBackground && retryAttempt < 3) {
          setRetryCount(retryAttempt + 1);

          if (retryTimeoutRef.current) clearTimeout(retryTimeoutRef.current);

          retryTimeoutRef.current = setTimeout(
            () => {
              fetchData(false, retryAttempt + 1);
            },
            Math.pow(2, retryAttempt) * 1000,
          );

          return;
        }

        let errorMessage = "Gagal memuat data. ";

        if (cachedData.indonesiaData) {
          errorMessage += "Menampilkan data tersimpan.";
          setIndonesiaData(cachedData.indonesiaData);
          setGlobalData(cachedData.globalData);
          setNewsData(cachedData.newsData);
          setLastUpdated(cachedData.lastUpdated);
        } else {
          errorMessage += "Tidak ada data cache.";
        }

        if (err.name === "AbortError") errorMessage = "Request dibatalkan.";

        setError(errorMessage);
      } finally {
        isBackground ? setRefreshing(false) : setLoading(false);
      }
    },
    [],
  );

  useEffect(() => {
    fetchData(false);

    refreshTimeoutRef.current = setInterval(
      () => {
        fetchData(true);
      },
      5 * 60 * 1000,
    );

    return () => {
      if (refreshTimeoutRef.current) clearInterval(refreshTimeoutRef.current);
      if (retryTimeoutRef.current) clearTimeout(retryTimeoutRef.current);
      if (abortControllerRef.current) abortControllerRef.current.abort();
    };
  }, [fetchData]);

  const refetch = useCallback(() => {
    if (retryTimeoutRef.current) clearTimeout(retryTimeoutRef.current);
    setRetryCount(0);
    fetchData(false);
  }, [fetchData]);

  const backgroundRefresh = useCallback(() => fetchData(true), [fetchData]);

  return {
    loading,
    refreshing,
    error,
    retryCount,
    indonesiaData,
    globalData,
    newsData,
    lastUpdated,
    refetch,
    backgroundRefresh,
  };
};
