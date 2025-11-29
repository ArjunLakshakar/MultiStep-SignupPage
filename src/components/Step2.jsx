import React, { useState, useEffect } from "react";
import Input from "./ui/Input";
import PasswordInput from "./ui/PasswordInput";

export default function Step2({ data, update, next, back }) {
  const [errors, setErrors] = useState({});

  useEffect(() => setErrors({}), [data]);

  function handleNext() {
    const e = {};
    if (!data.username.trim()) e.username = "Username is required";
    if (!data.password || data.password.length < 6)
      e.password = "Password must be at least 6 characters";
    if (data.confirmPassword !== data.password)
      e.confirmPassword = "Passwords do not match";
    setErrors(e);
    if (Object.keys(e).length === 0) next();
  }

  return (
    <div className="animate-fadeIn">
      <h2 className="text-xl font-bold text-white mb-6 drop-shadow">
        Step 2 — Account Details
      </h2>

      <div className="space-y-5">
        <Input
          label="Username"
          value={data.username}
          onChange={(v) => update({ username: v })}
          error={errors.username}
          id="username"
        />

        <PasswordInput
          label="Password"
          value={data.password}
          onChange={(v) => update({ password: v })}
          error={errors.password}
          id="password"
        />

        <PasswordInput
          label="Confirm Password"
          value={data.confirmPassword}
          onChange={(v) => update({ confirmPassword: v })}
          error={errors.confirmPassword}
          id="confirmPassword"
        />
      </div>

      <div className="flex justify-between mt-8">
        <button
          onClick={back}
          className="px-6 py-3 rounded-xl border border-white/40 
          text-white/90 hover:bg-white/10 transition-all backdrop-blur-md"
        >
          ← Back
        </button>

        <button
          onClick={handleNext}
          className="px-6 py-3 bg-white/20 text-white rounded-xl
          backdrop-blur-lg border border-white/40 shadow-lg hover:bg-white/30
          transition-all duration-200"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
