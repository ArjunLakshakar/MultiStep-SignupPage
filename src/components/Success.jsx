import React from "react";

export default function Success() {
  return (
    <div className="text-center py-16 animate-fadeIn">

      {/* Animated Check Icon Wrapper */}
      <div className="relative inline-flex items-center justify-center mb-8">

        {/* Soft outer glow ring */}
        <div className="absolute w-32 h-32 rounded-full bg-white/20 blur-3xl opacity-60 animate-pulse"></div>

        {/* Circle + Icon */}
        <div className="w-24 h-24 rounded-full bg-gradient-to-br 
          from-green-300 to-green-500 flex items-center justify-center 
          shadow-xl ring-4 ring-white/20 animate-scaleIn">

          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-12 h-12 text-white"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
      </div>

      {/* Title */}
      <h3 className="text-3xl font-bold text-white drop-shadow mb-2">
        Signup Successful 🎉
      </h3>

      {/* Subtitle */}
      <p className="text-white/80 text-sm max-w-sm mx-auto">
        Welcome aboard! Your account has been successfully created.
      </p>

      {/* CTA Button */}
      <div className="mt-8">
        <button
          className="px-6 py-3 rounded-xl bg-white/20 text-white 
          backdrop-blur-xl border border-white/30 shadow-lg
          hover:bg-white/30 transition-all duration-200"
          onClick={() => window.location.reload()}
        >
          Back to Start
        </button>
      </div>
    </div>
  );
}
