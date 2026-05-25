import { getCardColors } from "../../../utils/formatters";

const StatCard = ({ title, value, subtitle, type = "primary" }) => {
  const colors = getCardColors(type);

  const formatNumber = (n) =>
    (n ?? null) === null ? "N/A" : n.toLocaleString("id-ID");

  return (
    <div className="h-full rounded-2xl border border-slate-200 bg-white overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl shadow-md cursor-pointer">
      <div
        className="flex items-center justify-between px-5 py-4 text-white text-sm font-semibold uppercase tracking-wide"
        style={{ background: colors.gradient }}
      >
        {title}
      </div>

      <div className="px-5 py-6 text-center">
        <div
          className="text-[2.8rem] font-bold leading-tight"
          style={{ color: colors.bg }}
        >
          {formatNumber(value)}
        </div>

        {subtitle && (
          <div className="text-gray-500 text-sm mt-2">{subtitle}</div>
        )}
      </div>
    </div>
  );
};

export default StatCard;
