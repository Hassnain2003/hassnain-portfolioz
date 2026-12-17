import { describe, expect, it } from "vitest";
import { facts } from "@/data/facts";

describe("facts", () => {
  it("exports the expected identity", () => {
    expect(facts.name).toBe("Hassnain Abbas");
    expect(facts.role).toBe("AI & Backend Engineer");
    expect(facts.availability).toBe("full-time from 4 January 2027");
  });

  it("lists projects in the given order", () => {
    expect(facts.projects.map((p) => p.name)).toEqual([
      "AgentDine",
      "kube-triage",
      "OpenAI-compatible LLM gateway",
      "Algorithmic trading engine",
      "D&Z Cartique",
      "QLSS",
    ]);
  });

  it("links the public preview and measured runs", () => {
    expect(facts.projects[0].live).toBe("https://agentdine.tech");
    expect(facts.projects[1].demo).toBe("/projects/kube-triage/replay");
    expect(facts.projects[2].result).toContain("8,393");
  });

  it("has resume link", () => {
    expect(facts.links.resume).toBe("/resume");
  });
});
