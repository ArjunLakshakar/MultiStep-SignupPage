import React, { useState, useEffect } from "react";
import Input from "./ui/Input";
import { validateEmail } from "../utils/validators";

export default function Step1({ data, update, next }) {
  const [errors, setErrors] = useState({});
  useEffect(() => setErrors({}), [data]);

  function handleNext() {
    const e = {};
    if (!data.fullName.trim()) e.fullName = "Full name is required";
    if (!validateEmail(data.email)) e.email = "Invalid email address";
    if (!data.phone.trim()) e.phone = "Phone number is required";
    setErrors(e);
    if (Object.keys(e).length === 0) next();
  }

  return (
    <div className="animate-fadeIn">
      <h2 className="text-xl font-bold text-white mb-6 drop-shadow">
        Step 1 — Personal Information
      </h2>

      <div className="space-y-5">
        <Input
          label="Full Name"
          value={data.fullName}
          onChange={(v) => update({ fullName: v })}
          error={errors.fullName}
          id="fullName"
        />
        <Input
          label="Email Address"
          value={data.email}
          onChange={(v) => update({ email: v })}
          error={errors.email}
          id="email"
        />
        <Input
          label="Phone Number"
          value={data.phone}
          onChange={(v) => update({ phone: v })}
          error={errors.phone}
          id="phone"
        />
      </div>

      <div className="flex justify-end mt-8">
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
