import { it, expect } from "vitest";
import { portfolioAnswer } from "./portfolio-answer";
it("answers typed questions about redelivery", () => {
  expect(
    portfolioAnswer("How does AgentDine handle duplicates?").answer,
  ).toContain("100 duplicates");
});
it("uses the previous project for a follow-up", () => {
  expect(
    portfolioAnswer("What went wrong?", ["Explain kube-triage"]).answer,
  ).toContain("schema validation");
});
it("attributes company results", () => {
  expect(portfolioAnswer("What did he do at Delta Plus?").answer).toContain(
    "Delta Plus reported",
  );
});
it("identifies reference answers and avoids guessing", () => {
  expect(portfolioAnswer("what is the weather?")).toMatchObject({
    mode: "reference",
    answer: expect.stringContaining("couldn’t match"),
  });
});
