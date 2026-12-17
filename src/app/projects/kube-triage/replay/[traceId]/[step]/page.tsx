import { RunView } from "@/components/run-view";
import runs from "@/data/evaluations.json";
import { notFound } from "next/navigation";
export const metadata = {
  title: "Kubernetes diagnosis run",
  robots: { index: false },
};
export const generateStaticParams = () =>
  runs.map((r) => ({ traceId: r.fault, step: String(r.run - 1) }));
export default async function Replay({
  params,
}: {
  params: Promise<{ traceId: string; step: string }>;
}) {
  const { traceId, step } = await params;
  const index = runs.findIndex(
    (r) => r.fault === traceId && String(r.run - 1) === step,
  );
  if (index < 0) notFound();
  return <RunView index={index} />;
}
