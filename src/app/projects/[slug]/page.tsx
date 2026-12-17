import Link from "next/link";
import { studies } from "@/data/case-studies";
import { facts } from "@/data/facts";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ArrowRight } from "lucide-react";
import { Evidence } from "@/components/evidence";
import { OrderFlow } from "@/components/order-flow";
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () =>
  Object.keys(studies).map((slug) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = facts.projects.find((p) => p.slug === slug);
  return {
    title: p?.name ?? "Portfolio",
    description: p?.description,
    alternates: { canonical: "/projects/" + slug },
  };
}
export default async function Case({ params }: Props) {
  const { slug } = await params;
  if (slug === "this-site")
    return (
      <article className="shell article">
        <Link className="textlink" href="/">
          ← Portfolio
        </Link>
        <h1>Building this portfolio</h1>
        <p>
          I replaced a WebGL project browser with server-rendered HTML so every
          case study opens even with JavaScript disabled. The order walkthrough
          uses SVG. The Kubernetes explorer shows the same 30 runs as the
          evaluation matrix.
        </p>
        <a
          className="textlink"
          href={facts.links.github + "/hassnain-portfolio"}
        >
          View source <ArrowUpRight />
        </a>
      </article>
    );
  const study = studies[slug],
    project = facts.projects.slice(0, 3).find((p) => p.slug === slug);
  if (!project || !study) notFound();
  const next =
    facts.projects[(facts.projects.findIndex((p) => p.slug === slug) + 1) % 3];
  return (
    <article className="shell article">
      <Link href="/#projects" className="textlink">
        <ArrowLeft />
        Selected work
      </Link>
      <h1>{project.name}</h1>
      <p className="lead">{project.description}</p>
      {"context" in project && <small>{project.context}</small>}
      <div className="buttons">
        <a className="btn primary" href={project.live || project.repo}>
          {project.live ? "Public preview" : "Source code"}
          <ArrowUpRight />
        </a>
        {project.demo && (
          <a href={project.demo} className="btn">
            Explore 30 runs <ArrowRight />
          </a>
        )}
        {study.source && (
          <a href={study.source} className="textlink">
            Results <ArrowUpRight />
          </a>
        )}
      </div>
      <Evidence slug={slug} />
      <h2>{study.question}</h2>
      <p>{study.problem}</p>
      {slug === "agentdine" ? (
        <OrderFlow />
      ) : (
        <div className="pipeline">
          {(slug === "kube-triage"
            ? ["LangGraph", "Read-only MCP", "Kubernetes", "Diagnosis"]
            : ["API key", "Rate limit", "Queue", "Inference", "SSE"]
          ).map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
      )}
      {study.decisions.map(([label, text]) => (
        <section key={label}>
          <h3>{label}</h3>
          <p>{text}</p>
        </section>
      ))}
      <h2>What the tests showed</h2>
      <strong className="highlight">{project.result}</strong>
      <p>{study.lesson}</p>
      <a className="textlink next" href={"/projects/" + next.slug}>
        Next project · {next.name} <ArrowRight />
      </a>
    </article>
  );
}
