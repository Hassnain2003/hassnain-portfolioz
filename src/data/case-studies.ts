export const studies: Record<
  string,
  {
    question: string;
    problem: string;
    decisions: [string, string][];
    lesson: string;
    source?: string;
  }
> = {
  agentdine: {
    question: "What if an order arrives twice?",
    problem:
      "A restaurant can receive the same WhatsApp event twice while two customers try to buy the last item. The language model can interpret the message, but the database has to decide whether the order can go through.",
    decisions: [
      [
        "Save the message first",
        "FastAPI verifies the webhook signature and records the event in a PostgreSQL inbox. A worker processes the message separately. The outbox can retry a failed reply without creating another order.",
      ],
      [
        "Keep inventory checks deterministic",
        "The LangGraph waiter interprets English, Urdu and Roman Urdu. The kitchen checks the menu and reserves stock under row locks. A cancellation releases that reservation once, even if the cancellation is retried.",
      ],
      [
        "Connect the counter and kitchen",
        "The Next.js dashboard brings together orders, payment proof review and feedback. The point of sale supports staff roles, split payments and refunds. Recipes connect menu sales to shared ingredient stock.",
      ],
      [
        "Evaluate demand forecasts separately",
        "A separate analytics service compares seasonal naïve, Holt-Winters and Croston/SBA forecasts. Rolling the forecast date forward tests each method against later sales.",
      ],
    ],
    lesson:
      "We tested the inbox with 100 signed events and 100 duplicates. Duplicate delivery and simultaneous purchases are separate failure modes, so the test suite exercises both message handling and stock reservation.",
  },
  "kube-triage": {
    question: "Can an agent diagnose an incident with read-only access?",
    problem:
      "A failing pod can point to a bad image, a bad configuration or a dependency further upstream. An operator needs a diagnosis they can check before changing anything.",
    decisions: [
      [
        "Limit what tools can do",
        "A read-only MCP server exposes cluster observations to the LangGraph agent. Kubernetes RBAC blocks changes and access to secrets, even if the model requests them.",
      ],
      [
        "Treat logs as untrusted input",
        "The agent separates tool output from instructions. Tests include prompt injection in logs. The final report must identify the fault and cite evidence.",
      ],
      [
        "Repeat the same failures",
        "I injected six fault types in a local kind cluster and ran each five times with gpt-oss-120b. A rule-based scorer checked the cause and supporting evidence.",
      ],
    ],
    lesson:
      "On the second crash-loop run, the agent returned a report that failed schema validation. The scorer counted it as a miss. The other five scenarios passed all five runs.",
    source:
      "https://github.com/Hassnain2003/kube-triage/blob/main/docs/results.md",
  },
  "llm-gateway": {
    question: "What happens when inference falls behind?",
    problem:
      "A slow model can leave clients waiting while a server accepts more requests than it can process. I wanted callers to know when to retry and the server to release work when a client disappeared.",
    decisions: [
      [
        "Separate two kinds of overload",
        "A token bucket per key returns HTTP 429 when a client exceeds its allowance. A bounded queue returns HTTP 503 when the service is full. Both include Retry-After.",
      ],
      [
        "Stop abandoned work",
        "The gateway streams responses over server-sent events. Disconnect handling and timeouts cancel upstream requests. Structured logs and Prometheus metrics expose queue depth and latency in Grafana.",
      ],
      [
        "Test the complete path",
        "GitHub Actions runs 22 tests, builds the Docker image and checks a deployment in kind. The benchmark uses k6 with fixed prompts and a CPU-only TinyLlama 1.1B model.",
      ],
    ],
    lesson:
      "At 16 virtual users the system served 1.167–1.383 requests per second. More concurrency increased waiting time as inference saturated. The overload test returned 21 successful responses and held the queue at its configured limit.",
    source: "https://github.com/Hassnain2003/openai-llm-gateway#readme",
  },
};
