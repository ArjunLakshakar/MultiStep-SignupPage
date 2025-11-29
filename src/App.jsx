import React, { useEffect, useState } from "react";
import Step1 from "./components/Step1";
import Step2 from "./components/Step2";
import Step3 from "./components/Step3";
import Success from "./components/Success";
import Progress from "./components/Progress";
import { saveDraft, loadDraft, clearDraft } from "./utils/localStorage";
import clsx from "clsx";

const initialData = {
  fullName: "",
  email: "",
  phone: "",
  username: "",
  password: "",
  confirmPassword: "",
};

export default function App() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState(initialData);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const draft = loadDraft();
    if (draft) {
      setData(draft);
    }
  }, []);

  useEffect(() => {
    // autosave draft
    saveDraft(data);
  }, [data]);

  function update(fields) {
    setData((prev) => ({ ...prev, ...fields }));
  }

  function next() {
    setStep((s) => Math.min(4, s + 1));
  }
  function back() {
    setStep((s) => Math.max(1, s - 1));
  }

  function goTo(stepNum) {
    setStep(stepNum);
  }

  function handleSubmit() {
    clearDraft();
    setSubmitted(true);
    setStep(4);
  }

  return (
    <div className="min-h-screen p-6 flex items-center justify-center
  bg-[#0d0b1f] relative overflow-hidden">

      {/* Gradient Blob Top Left */}
      <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px]
      bg-purple-600/30 rounded-full blur-[180px]"></div>

      {/* Gradient Blob Bottom Right */}
      <div className="absolute bottom-[-200px] right-[-200px] w-[600px] h-[600px]
      bg-indigo-600/30 rounded-full blur-[200px]"></div>



      <div className="w-full max-w-4xl">
        {/* Outer Card */}
        <div className="
  relative backdrop-blur-2xl 
  bg-white/10 
  border border-white/20 
  shadow-[0_0_40px_rgba(0,0,0,0.4)]
  rounded-3xl p-8 md:p-12 text-white
  before:absolute before:inset-0 before:rounded-3xl
  before:p-[2px] before:bg-gradient-to-br 
  before:from-purple-500/40 before:via-transparent before:to-blue-500/40
  before:-z-10
">

          {/* TOP GLOW BAR */}
          <div className="
    absolute top-0 left-1/2 -translate-x-1/2
    w-[60%] h-20 
    bg-gradient-to-b from-white/30 to-transparent 
    blur-xl opacity-20
  "></div>

          <div className="flex flex-col md:flex-row gap-10">

            {/* LEFT PANEL */}
            <div className="md:w-1/3">
              <h1 className="text-3xl font-bold tracking-tight drop-shadow-lg">
                Create Account
              </h1>

              <p className="text-sm text-white/80 mt-1">
                A smooth 3-step onboarding experience
              </p>

              <div className="mt-8">
                <Progress step={step} />
              </div>

              <div className="mt-8 text-xs text-white/60">
                <p>✨ Auto-save draft</p>
                <p>✨ Beautiful transitions</p>
                <p>✨ Mobile responsive</p>
              </div>
            </div>

            {/* RIGHT PANEL */}
            <div className="md:w-2/3">
              <div className={clsx("transition-all duration-300 ease-in-out animate-fadeIn")}>
                {step === 1 && (
                  <div className="animate-slideUp">
                    <Step1 data={data} update={update} next={next} />
                  </div>
                )}

                {step === 2 && (
                  <div className="animate-slideUp">
                    <Step2
                      data={data}
                      update={update}
                      next={next}
                      back={back}
                    />
                  </div>
                )}

                {step === 3 && (
                  <div className="animate-slideUp">
                    <Step3
                      data={data}
                      back={back}
                      submit={handleSubmit}
                      goTo={goTo}
                    />
                  </div>
                )}

                {step === 4 && (
                  <div className="animate-scaleIn">
                    <Success />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>


        {/* FOOTER */}
        <div className="text-center text-white/60 text-xs mt-4">
          <p>Use the Submit button on Step 3 when you're ready 🚀</p>
        </div>
      </div>
    </div>
  );
}
