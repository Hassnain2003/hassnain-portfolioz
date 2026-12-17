import { ImageResponse } from "next/og";
import { facts } from "@/data/facts";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Card() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        background: "#090a0e",
        color: "white",
        width: "100%",
        height: "100%",
        padding: 94,
      }}
    >
      <div style={{ fontSize: 90, fontWeight: 700 }}>{facts.name}</div>
      <div style={{ fontSize: 56, color: "#82a7ff", marginTop: 16 }}>
        {facts.role}
      </div>
      <div style={{ fontSize: 28, color: "#b1bfdb", marginTop: 60 }}>
        AgentDine · kube-triage · LLM gateway
      </div>
    </div>,
    size,
  );
}
