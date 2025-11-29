import React from "react";

export default function Step3({ data, back, submit, goTo }) {
  return (
    <div className="animate-fadeIn">
      <h2 className="text-xl font-bold text-white mb-6 drop-shadow">
        Step 3 — Review & Confirm
      </h2>

      <div className="space-y-4">
        <SummaryRow label="Full Name" value={data.fullName} onEdit={() => goTo(1)} />
        <SummaryRow label="Email" value={data.email} onEdit={() => goTo(1)} />
        <SummaryRow label="Phone" value={data.phone} onEdit={() => goTo(1)} />
        <SummaryRow label="Username" value={data.username} onEdit={() => goTo(2)} />
        <SummaryRow
          label="Password"
          value={"•".repeat(Math.max(6, data.password.length || 6))}
          onEdit={() => goTo(2)}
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

        <div className="flex gap-4">
          <button
            onClick={() => alert('Draft already auto-saved')}
            className="px-5 py-3 rounded-xl border border-white/40 
            text-white/80 hover:bg-white/10 transition-all backdrop-blur-md"
          >
            Save Draft
          </button>

          <button
            onClick={submit}
            className="px-6 py-3 bg-blue-300 text-blue-900 font-semibold rounded-xl
            shadow-lg hover:bg-blue-200 transition-all"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}

function SummaryRow({ label, value, onEdit }) {
  return (
    <div className="flex items-center justify-between p-4 
    rounded-xl bg-white/10 border border-white/20 backdrop-blur-lg
    shadow-sm">

      <div>
        <div className="text-xs text-white/60">{label}</div>
        <div className="text-sm font-semibold text-white">{value}</div>
      </div>

      <button
        onClick={onEdit}
        className="text-sm text-blue-300 hover:text-blue-200 transition"
      >
        Edit
      </button>
    </div>
  );
}
