import { RunView } from "@/components/run-view";
export const metadata = { title: "Kubernetes diagnosis runs" };
export default function Replay() {
  return <RunView index={0} />;
}
