import React from "react";

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white p-5">
      <div className="bg-gray-100 p-10 rounded-xl shadow-md max-w-md text-center">
        <div className="text-6xl mb-5">⚠️</div>

        <h2 className="text-2xl font-bold text-red-500 mb-4">Error</h2>

        <p className="text-gray-600 mb-6 leading-relaxed">{message}</p>

        <button
          onClick={onRetry}
          className="bg-[#1a1a2e] text-white px-7 py-3 rounded font-semibold transition hover:bg-red-500 hover:-translate-y-1"
        >
          Coba Lagi
        </button>
      </div>
    </div>
  );
};

export default ErrorMessage;
