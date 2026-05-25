// Format angka
export const formatNumber = n =>
  n == null ? "N/A" : n.toLocaleString("id-ID")

// Format tanggal YYYYMMDD → YYYY-MM-DD
export const formatDate = d =>
  d ? `${d}`.replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3") : "Tidak diketahui"

// Warna card
const colors = {
  primary:   { bg:"#4361ee", gradient:"linear-gradient(135deg,#4361ee,#3046c0)" },
  success:   { bg:"#06d6a0", gradient:"linear-gradient(135deg,#06d6a0,#05b586)" },
  danger:    { bg:"#ef476f", gradient:"linear-gradient(135deg,#ef476f,#d33f63)" },
  warning:   { bg:"#ffb703", gradient:"linear-gradient(135deg,#ffb703,#e0a102)" },
  info:      { bg:"#4cc9f0", gradient:"linear-gradient(135deg,#4cc9f0,#3ab1d4)" },
  secondary: { bg:"#6c757d", gradient:"linear-gradient(135deg,#6c757d,#5a6268)" }
}

export const getCardColors = type => colors[type] || colors.primary