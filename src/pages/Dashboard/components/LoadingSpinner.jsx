const LoadingSpinner = () => (
  <div className="flex flex-col items-center justify-center min-h-screen bg-white">
    {/* Spinner */}
    <div className="relative w-14 h-14">
      <div className="absolute inset-0 rounded-full border-4 border-gray-200"></div>

      <div className="absolute inset-0 rounded-full border-4 border-red-500 border-t-transparent animate-spin"></div>
    </div>

    {/* Text */}
    <p className="mt-6 text-gray-700 text-lg font-medium animate-pulse">
      Loading data...
    </p>
  </div>
);

export default LoadingSpinner;
