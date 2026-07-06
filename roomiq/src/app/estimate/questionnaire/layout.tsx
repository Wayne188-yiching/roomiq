import { QuestionnaireProvider } from "@/lib/questionnaire/store";

export default function QuestionnaireLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <QuestionnaireProvider>{children}</QuestionnaireProvider>;
}
