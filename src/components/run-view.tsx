import Link from "next/link";
import { faults } from "./evidence";
import runs from "@/data/evaluations.json";
import { ArrowLeft, ArrowRight } from "lucide-react";
export function RunView({ index }: { index: number }) {
  const r = runs[index];
  const url = (i: number) =>
    "/projects/kube-triage/replay/" + runs[i].fault + "/" + (runs[i].run - 1);
  return (
    <article className="shell article">
      <Link className="textlink" href="/projects/kube-triage">
        <ArrowLeft />
        kube-triage
      </Link>
      <h1>Diagnosis runs</h1>
      <p>
        Six faults, five attempts each. These are recorded evaluation summaries
        from November 9, 2026, using gpt-oss-120b on kind. Per-tool logs were
        not recorded in this dataset.
      </p>
      <div className="runs">
        {Object.entries(faults).map(([key, name], i) => (
          <a
            href={url(i * 5)}
            aria-current={r.fault === key ? "true" : undefined}
            key={key}
          >
            {name}
          </a>
        ))}
      </div>
      <h2>{faults[r.fault]}</h2>
      <div className="runs">
        {runs.map(
          (row, i) =>
            row.fault === r.fault && (
              <a
                key={i}
                href={url(i)}
                aria-current={index === i ? "step" : undefined}
              >
                Run {row.run} {row.correct ? "✓" : "×"}
              </a>
            ),
        )}
      </div>
      <strong className="highlight">
        {r.correct
          ? "Correct diagnosis with evidence"
          : "Missed diagnosis · invalid report schema"}
      </strong>
      <dl>
        {[
          ["Prediction", faults[r.predicted] || "Unknown"],
          ["Duration", r.wall_clock_seconds + " seconds"],
          ["Tool calls", r.tool_calls],
          ["Tokens", r.input_tokens + " in · " + r.output_tokens + " out"],
          ["HTTP 429 retries", r.retries_429],
          ["Stop reason", r.stopped_reason],
        ].map(([k, v]) => (
          <div key={k} className="runrow row">
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <div className="row mt-8">
        {index > 0 ? (
          <a className="textlink" href={url(index - 1)}>
            <ArrowLeft />
            Previous
          </a>
        ) : (
          <span />
        )}
        <small>{index + 1} / 30</small>
        {index < 29 ? (
          <a className="textlink" href={url(index + 1)}>
            Next <ArrowRight />
          </a>
        ) : (
          <a className="textlink" href={url(0)}>
            Start over
          </a>
        )}
      </div>
    </article>
  );
}
