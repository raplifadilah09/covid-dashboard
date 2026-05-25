import axios from 'axios';

const API_BASE_URL = 'https://disease.sh/v3/covid-19';

export const fetchIndonesiaData = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/countries/indonesia`);
    
    return {
      confirmed: response.data.cases,          // total kasus
      recovered: response.data.recovered,      // total sembuh
      deaths: response.data.deaths,            // total meninggal
      active: response.data.active,             // kasus aktif
      todayCases: response.data.todayCases,     // kasus baru hari ini
      todayDeaths: response.data.todayDeaths,   // meninggal baru hari ini
      population: response.data.population,     // total populasi
      lastUpdate: response.data.updated,        // timestamp update terakhir
      country: response.data.country            // nama negara
    };
  } catch (error) {
    console.error('Error fetching data:', error);
    throw new Error('Gagal mengambil data COVID-19 Indonesia');
  }
};

export const fetchHistoricalData = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/historical/indonesia?lastdays=7`);
    return response.data.timeline;
  } catch (error) {
    console.error('Error fetching historical data:', error);
    return null; 
  }
};