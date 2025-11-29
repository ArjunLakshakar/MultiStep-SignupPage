import React, { useState } from "react";

export default function PasswordInput({ label, value, onChange, error, id }) {
  const [show, setShow] = useState(false);

  return (
    <div className="w-full">
      <label
        htmlFor={id}
        className="text-sm font-medium text-white mb-1 block drop-shadow"
      >
        {label}
      </label>

      <div className="relative">
        <input
          id={id}
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={
            "w-full px-4 py-2 rounded-lg border bg-white text-gray-900 " +
            "focus:outline-none focus:ring-2 focus:ring-purple-400 " +
            "placeholder-gray-500 shadow-sm " +
            (error ? "border-red-400" : "border-white/60")
          }
          placeholder={label}
        />

        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          className="absolute right-3 top-2 text-xs text-gray-700 hover:text-gray-900"
        >
          {show ? "Hide" : "Show"}
        </button>
      </div>

      {error && <p className="text-xs text-red-300 mt-1">{error}</p>}
    </div>
  );
}
