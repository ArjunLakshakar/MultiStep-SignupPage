import React from "react";

export default function Input({ label, value, onChange, error, id }) {
  return (
    <div className="w-full">
      <label
        htmlFor={id}
        className="text-sm font-medium text-white mb-1 block drop-shadow"
      >
        {label}
      </label>

      <input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={
          "w-full px-4 py-2 rounded-lg border text-gray-900 bg-white/70 " +
          "focus:outline-none focus:ring-2 focus:ring-purple-400 placeholder-gray-500 " +
          (error ? "border-red-400" : "border-white/30")
        }
        placeholder={label}
      />

      {error && <p className="text-xs text-red-300 mt-1">{error}</p>}
    </div>
  );
}
