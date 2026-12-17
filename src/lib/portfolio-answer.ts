import { facts } from "@/data/facts";
import { studies } from "@/data/case-studies";

export function portfolioAnswer(input: string, previous: string[] = []) {
  const q = input.toLowerCase();
  const reply = (answer: string, source: string) => ({
    answer,
    sources: ["Portfolio facts", source],
    mode: "reference",
  });
  if (/availab|looking for|open to|open for|when can|start date/.test(q))
    return reply(
      "Hassnain is available " +
        facts.availability +
        " for AI and backend engineering roles.",
      "Availability",
    );
  if (
    /contact|email|linkedin|github profile|résumé|resume|\bcv\b|book a call/.test(
      q,
    )
  )
    return reply(
      "You can email Hassnain at " +
        facts.links.email +
        " or open his résumé via the About section. His GitHub profile is " +
        facts.links.github +
        ".",
      "Links",
    );
  if (
    /graduat|education|degree|university|studying|based in|where (is|does)/.test(
      q,
    )
  )
    return reply(
      "Hassnain is based in " + facts.location + ". " + facts.education + ".",
      "Identity",
    );
  const employer = facts.experience.find((e) =>
    q.includes(e.employer.toLowerCase()),
  );
  if (employer)
    return reply(
      [
        employer.role +
          " at " +
          employer.employer +
          " (" +
          employer.period +
          ").",
        ...employer.description,
      ].join(" "),
      employer.employer,
    );
  if (/intern|experience|previous work|work history|employer|worked at/.test(q))
    return reply(
      facts.experience
        .map(
          (e) =>
            e.role +
            " at " +
            e.employer +
            " (" +
            e.period +
            "). " +
            e.description[0],
        )
        .join(" "),
      "Experience",
    );
  const patterns = [
    /agent\s*dine|whatsapp|order|restaurant|webhook|inventory|stock|duplicate|best project|flagship|final.year project|\bfyp\b/,
    /kube|triage|diagnos|cluster|crash.loop|29\/30|incident/,
    /gateway|inference|overload|rate limit|streaming|k6/,
    /trading|crypto/,
    /cartique|commerce/,
    /qlss|appointment/,
  ];
  let index = patterns.findIndex((p) => p.test(q));
  if (
    index < 0 &&
    /\bit\b|that project|tell me more|how did|what about|its |what went wrong/.test(
      q,
    )
  ) {
    for (const question of previous.slice().reverse()) {
      index = patterns.findIndex((p) => p.test(question.toLowerCase()));
      if (index >= 0) break;
    }
  }
  if (index >= 0) {
    const p = facts.projects[index];
    const study = studies[p.slug];
    let answer = p.description.replace("I co-built", "Hassnain co-built");
    if (/stack|tools|technolog|built with|framework/.test(q))
      answer += " " + p.tags.join(", ") + ".";
    else if (/webhook|duplicat|inbox|retry/.test(q) && index === 0)
      answer = study.decisions[0][1] + " " + study.lesson;
    else if (/inventory|stock|oversell|concurren/.test(q) && index === 0)
      answer = study.decisions[1][1];
    else if (/forecast|analytics/.test(q) && index === 0)
      answer = study.decisions[3][1];
    else if (
      study &&
      /miss|fail|wrong|benchmark|accuracy|test|result|overload/.test(q)
    )
      answer = p.result + " " + study.lesson;
    else if ("detail" in p) answer += " " + p.detail + " " + p.result;
    return reply(p.name + " — " + answer, p.name);
  }
  if (
    /skills|languages|stack|tech|python|typescript|docker|fastapi|sql|framework/.test(
      q,
    )
  )
    return reply(
      facts.skills.map((g) => g.items.join(", ")).join(". ") + ".",
      "Skills",
    );
  if (/hire|projects?|portfolio|built|what does|work on/.test(q))
    return reply(
      "Hassnain co-built AgentDine for restaurant operations, a Kubernetes diagnostic agent and an OpenAI-compatible gateway. " +
        facts.projects[1].result,
      "Projects",
    );
  if (/^(hi|hello|hey)\b|who is|about hassnain|introduce/.test(q))
    return reply(
      "Hassnain Abbas is an AI and backend engineer in Islamabad. Ask about AgentDine, kube-triage, the LLM gateway or his availability.",
      "Identity",
    );
  return reply(
    "I couldn’t match that question to the portfolio. Try asking about a specific project or contact Hassnain at " +
      facts.links.email +
      ".",
    "Links",
  );
}
