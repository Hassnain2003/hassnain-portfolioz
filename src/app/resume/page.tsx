import { site } from "@/data/site";
import { facts } from "@/data/facts";
import { Download } from "lucide-react";
export const metadata = {
  title: "Résumé",
  alternates: { canonical: "/resume" },
};
export default function Resume() {
  const { links } = facts;
  return (
    <article className="shell cv">
      <a className="btn primary" href={links.pdf} download>
        <Download />
        Download PDF
      </a>
      <h1>Mohammad {facts.name}</h1>
      <strong>{facts.role}</strong>
      <div className="meta">
        {facts.location} · <a href={"mailto:" + links.email}>{links.email}</a> ·{" "}
        <a href={links.github}>GitHub</a> ·{" "}
        <a href={links.linkedin}>LinkedIn</a> · <a href={site.url}>Portfolio</a>
      </div>
      <h2>Education</h2>
      <p>{facts.education}</p>
      <h2>Experience</h2>
      {facts.experience.map((e) => (
        <section key={e.employer}>
          <h3>
            {e.employer} · {e.role} <span>{e.period}</span>
          </h3>
          <ul>
            {e.description.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </section>
      ))}
      <h2>Selected projects</h2>
      {facts.projects.slice(0, 3).map((p) => (
        <section key={p.slug}>
          <h3>
            <a href={p.live || p.repo}>{p.name} ↗</a>{" "}
            <span>{p.tags.join(" · ")}</span>
          </h3>
          <ul>
            <li>
              {p.description} {"context" in p && p.context}
            </li>
            <li>{"detail" in p && p.detail}</li>
            <li>{p.result}</li>
          </ul>
        </section>
      ))}
      <h2>Technical skills</h2>
      {facts.skills.map((g) => (
        <p key={g.area}>
          <b>{g.area} · </b>
          {g.items.join(", ")}
        </p>
      ))}
      <h2>Leadership</h2>
      {facts.leadership.map((l) => (
        <p key={l.organization}>
          {l.organization} · {l.role} · {l.period}
        </p>
      ))}
    </article>
  );
}
