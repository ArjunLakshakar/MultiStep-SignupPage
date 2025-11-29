import React from "react";
import clsx from "clsx";

export default function Progress({ step = 1 }) {
  const items = [
    { id: 1, title: "Personal", desc: "Name & email" },
    { id: 2, title: "Account", desc: "Username & password" },
    { id: 3, title: "Review", desc: "Confirm & submit" },
  ];

  return (
    <div className="relative pl-4">
      {/* Vertical connector line */}
      <div className="absolute left-3 top-0 h-full w-0.5 bg-white/30 rounded-full"></div>

      <ol className="space-y-8 relative z-10">
        {items.map((it, index) => {
          const isActive = step === it.id;
          const isCompleted = step > it.id;

          return (
            <li key={it.id} className="flex items-start gap-4 relative">

              {/* Step Badge */}
              <div
                className={clsx(
                  "w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shadow-lg relative z-20 transition-all duration-300",
                  {
                    // ACTIVE STEP
                    "bg-gradient-to-br from-white to-purple-200 text-purple-700 ring-2 ring-white shadow-purple-400/50":
                      isActive,

                    // COMPLETED STEP
                    "bg-white text-purple-600 ring-2 ring-purple-300":
                      isCompleted,

                    // UPCOMING STEP
                    "bg-white/20 text-white/70 backdrop-blur-lg border border-white/30":
                      !isActive && !isCompleted,
                  }
                )}
              >
                {isCompleted ? (
                  <span className="text-lg">✓</span>
                ) : (
                  it.id
                )}
              </div>

              {/* Step Title */}
              <div className="flex flex-col">
                <span
                  className={clsx(
                    "text-base font-semibold tracking-wide transition-all duration-300",
                    {
                      "text-white": isActive,
                      "text-white/90": isCompleted,
                      "text-white/60": !isActive && !isCompleted,
                    }
                  )}
                >
                  {it.title}
                </span>

                <span
                  className={clsx(
                    "text-xs transition-all duration-300",
                    {
                      "text-white/80": isActive,
                      "text-white/60": isCompleted,
                      "text-white/40": !isActive && !isCompleted,
                    }
                  )}
                >
                  {it.desc}
                </span>

                {/* Active Step Glow Bar */}
                {isActive && (
                  <div className="mt-2 h-1.5 w-16 rounded-full bg-white/60 blur-[1px]"></div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
