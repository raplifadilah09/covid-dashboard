import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';    // Naik 2 level: pages/Health/ -> src/components/
import Sidebar from '../../components/Sidebar';
import Footer from '../../components/Footer';
import { useCovidData } from '../../hooks/useCovidData';
import LoadingSpinner from '../Dashboard/components/LoadingSpinner';
import ErrorMessage from '../Dashboard/components/ErrorMessage';

const Health = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  
  const {
    loading,
    error,
    indonesiaData,
    newsData,
    lastUpdated,
    refetch
  } = useCovidData();

  const formatNumber = (num) => {
    if (!num) return '0';
    return num.toLocaleString('id-ID');
  };

  const healthNews = newsData['HEALTH'] || [];
  const filteredNews = searchQuery
    ? healthNews.filter(news =>
        news.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        news.content.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : healthNews;

  const totalArticles = Object.values(newsData).reduce(
    (acc, curr) => acc + curr.length, 0
  );

  const styles = {
    container: {
      maxWidth: '1400px',
      margin: '0 auto',
      padding: '0 20px'
    },
    mainContent: {
      display: 'flex',
      gap: '30px',
      marginTop: '30px'
    },
    content: {
      flex: 1
    },
    pageHeader: {
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
      borderRadius: '15px',
      padding: '30px',
      color: 'white',
      marginBottom: '30px'
    },
    pageTitle: {
      fontSize: '2rem',
      fontWeight: '700',
      marginBottom: '10px'
    },
    pageDesc: {
      fontSize: '1.1rem',
      opacity: 0.9,
      marginBottom: '20px'
    },
    searchBox: {
      background: 'white',
      border: 'none',
      borderRadius: '30px',
      padding: '12px 20px',
      width: '100%',
      maxWidth: '400px',
      fontSize: '0.95rem',
      outline: 'none'
    },
    statsRow: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '20px',
      marginBottom: '30px'
    },
    statsCard: {
      background: '#f8f9fa',
      borderRadius: '12px',
      padding: '20px',
      textAlign: 'center',
      border: '1px solid #eaeef2'
    },
    statsValue: {
      fontSize: '1.8rem',
      fontWeight: '700',
      margin: '10px 0',
      color: '#e63946'
    },
    newsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      gap: '20px',
      marginTop: '20px'
    },
    newsCard: {
      background: 'white',
      borderRadius: '12px',
      padding: '20px',
      border: '1px solid #eaeef2',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    newsTitle: {
      fontSize: '1.1rem',
      fontWeight: '600',
      marginBottom: '10px',
      lineHeight: '1.4'
    },
    newsMeta: {
      fontSize: '0.9rem',
      color: '#718096',
      display: 'flex',
      gap: '10px',
      marginTop: '15px'
    },
    noResult: {
      textAlign: 'center',
      padding: '60px',
      color: '#718096',
      background: '#f8f9fa',
      borderRadius: '12px'
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={refetch} />;

  return (
    <div>
      <Navbar />
      <div style={styles.container}>
        <div style={styles.mainContent}>
          <Sidebar />
          <div style={styles.content}>
            <div style={styles.pageHeader}>
              <h1 style={styles.pageTitle}>Health News</h1>
              <p style={styles.pageDesc}>
                Informasi kesehatan: {formatNumber(indonesiaData?.recovered)} sembuh, {formatNumber(indonesiaData?.deaths)} meninggal
              </p>
              <input
                type="text"
                placeholder="Cari berita kesehatan..."
                style={styles.searchBox}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div style={styles.statsRow}>
              <div style={styles.statsCard}>
                <div style={{ color: '#718096' }}>Tingkat Kesembuhan</div>
                <div style={styles.statsValue}>{((indonesiaData?.recovered / indonesiaData?.confirmed) * 100).toFixed(1)}%</div>
              </div>
              <div style={styles.statsCard}>
                <div style={{ color: '#718096' }}>Tingkat Kematian</div>
                <div style={{ ...styles.statsValue, color: '#3498db' }}>{((indonesiaData?.deaths / indonesiaData?.confirmed) * 100).toFixed(2)}%</div>
              </div>
              <div style={styles.statsCard}>
                <div style={{ color: '#718096' }}>Kasus Aktif</div>
                <div style={{ ...styles.statsValue, color: '#f39c12' }}>{formatNumber(indonesiaData?.active)}</div>
              </div>
              <div style={styles.statsCard}>
                <div style={{ color: '#718096' }}>Total Tes</div>
                <div style={{ ...styles.statsValue, color: '#2ecc71' }}>{formatNumber(indonesiaData?.tests)}</div>
              </div>
            </div>

            <h2 style={{ fontSize: '1.5rem', marginBottom: '20px', color: '#1a1a2e' }}>
              Berita Kesehatan {filteredNews.length > 0 ? `(${filteredNews.length})` : ''}
            </h2>
            
            {filteredNews.length > 0 ? (
              <div style={styles.newsGrid}>
                {filteredNews.map((news, idx) => (
                  <div
                    key={idx}
                    style={styles.newsCard}
                    onClick={() => navigate(`/article/${idx}`, { state: { article: { ...news, category: 'HEALTH' } } })}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-5px)';
                      e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <h3 style={styles.newsTitle}>{news.title}</h3>
                    <p style={{ color: '#718096', fontSize: '0.9rem' }}>
                      {news.content.substring(0, 120)}...
                    </p>
                    <div style={styles.newsMeta}>
                      <span>{news.date}</span>
                      <span>•</span>
                      <span>{news.source || news.author}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={styles.noResult}>
                Tidak ada berita untuk "{searchQuery}" di kategori Kesehatan
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer lastUpdated={lastUpdated} articleCount={totalArticles} />
    </div>
  );
};

export default Health;