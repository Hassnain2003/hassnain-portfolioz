import { ImageResponse } from "next/og";
import { facts } from "@/data/facts";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function ImageCard({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = facts.projects.find((p) => p.slug === slug);
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        padding: 90,
        background: "#0b1224",
        color: "white",
      }}
    >
      <div style={{ fontSize: 34, color: "#82a7ff" }}>
        {facts.name} · Engineering notes
      </div>
      <div style={{ fontSize: 74, fontWeight: 700, marginTop: 25 }}>
        {p?.name || "Portfolio"}
      </div>
      <div style={{ fontSize: 30, color: "#ccd6ea", marginTop: 40 }}>
        {p?.result || facts.role}
      </div>
    </div>,
    size,
  );
}
