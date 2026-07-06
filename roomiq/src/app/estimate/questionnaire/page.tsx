"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SizeStep } from "@/components/questionnaire/SizeStep";
import { AreasStep } from "@/components/questionnaire/AreasStep";
import { StyleStep } from "@/components/questionnaire/StyleStep";
import { BudgetStep } from "@/components/questionnaire/BudgetStep";

// One-page questionnaire that swaps the four steps via reducer + local step index.
// State persists across steps via QuestionnaireProvider (sessionStorage).
export default function QuestionnairePage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  const next = () => {
    if (step === 4) {
      router.push("/estimate/upload");
      return;
    }
    setStep((s) => (s + 1) as 1 | 2 | 3 | 4);
  };
  const back = () => {
    if (step === 1) return;
    setStep((s) => (s - 1) as 1 | 2 | 3 | 4);
  };

  return (
    <main className="min-h-screen bg-bg-primary">
      {step === 1 && <SizeStep onNext={next} />}
      {step === 2 && <AreasStep onBack={back} onNext={next} />}
      {step === 3 && <StyleStep onBack={back} onNext={next} />}
      {step === 4 && <BudgetStep onBack={back} onNext={next} />}
    </main>
  );
}
