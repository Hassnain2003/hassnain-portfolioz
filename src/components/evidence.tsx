import {
  BarChart3,
  Check,
  ChefHat,
  MessageCircle,
  Terminal,
} from "lucide-react";
import Image from "next/image";
import runs from "@/data/evaluations.json";
export const faults: Record<string, string> = {
  crashloop_bad_config: "Crash loop",
  oomkilled: "Out of memory",
  imagepull_wrong_tag: "Wrong image tag",
  readiness_dependency_down: "Dependency down",
  wrong_dependency_url: "Wrong URL",
  worker_backlog: "Worker backlog",
};
export function Evidence({ slug }: { slug: string }) {
  if (slug === "agentdine")
    return (
      <div className="art restaurant">
        <Image
          unoptimized
          src="/agentdine.png"
          width={536}
          height={607}
          alt="AgentDine public preview with sample kitchen orders"
        />
        <div className="conversation">
          <strong>
            <span>
              <ChefHat />
            </span>
            AgentDine
          </strong>
          <div className="chatbubble">
            2 zinger burgers please <Check />
          </div>
          <div className="chatbubble response">
            2 zinger burgers. Pickup or delivery?
          </div>
          <small>
            <MessageCircle />
            Sample conversation
          </small>
        </div>
      </div>
    );
  if (slug === "kube-triage")
    return (
      <div className="art cluster">
        <div className="console">
          <div className="row">
            <span>
              <Terminal /> Fault evaluation
            </span>
            <b>29 / 30</b>
          </div>
          {Object.entries(faults).map(([key, name]) => (
            <div key={key} className="row">
              <span>{name}</span>
              <span>
                {runs
                  .filter((r) => r.fault === key)
                  .map((r) => (
                    <i
                      key={r.run}
                      className={r.correct ? "hit" : "miss"}
                      aria-label={r.correct ? "Correct" : "Miss"}
                    >
                      {r.correct ? "✓" : "×"}
                    </i>
                  ))}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  return (
    <div className="art gateway">
      <div className="console">
        <div className="row">
          <span>
            <BarChart3 />
            Throughput
          </span>
          <b>req / sec</b>
        </div>
        {[
          "0.483–0.600",
          "0.550–0.600",
          "0.933–1.167",
          "1.083–1.167",
          "1.167–1.383",
        ].map((label, i) => (
          <div className="barline" key={label}>
            <span>{2 ** i} VU</span>
            <div>
              <div
                style={{
                  width: (parseFloat(label.split("–")[1]) / 1.4) * 100 + "%",
                }}
              />
            </div>
            {label}
          </div>
        ))}
        <small>TinyLlama 1.1B · CPU only · virtual users</small>
      </div>
    </div>
  );
}
