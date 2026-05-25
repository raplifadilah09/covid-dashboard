const Header = ({ title = "🇮🇩 COVID-19 Dashboard", date }) => (
  <div className="mb-8">
    <h1 className="text-4xl font-bold text-gray-800 mb-2">{title}</h1>

    {date && (
      <p className="text-gray-500">
        Update terakhir:{" "}
        {new Date(date).toLocaleDateString("id-ID", {
          year: "numeric",
          month: "long",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })}
      </p>
    )}
  </div>
);

export default Header;