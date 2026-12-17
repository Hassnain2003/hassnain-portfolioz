import {
  ArrowDown,
  ArrowUpRight,
  Download,
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Calendar,
  ChefHat,
  Box,
  Waypoints,
} from "lucide-react";
import { WorkReveal } from "@/components/work-reveal";
import { OrderFlow } from "@/components/order-flow";
import { Evidence } from "@/components/evidence";
import { facts } from "@/data/facts";
import { site } from "@/data/site";
export const metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    title: site.title,
    url: site.url,
    description: site.description,
  },
};
const { links } = facts;
function Social() {
  return (
    <div className="social">
      <a href={links.github} aria-label="GitHub">
        <Github />
      </a>
      <a href={links.linkedin} aria-label="LinkedIn">
        <Linkedin />
      </a>
      <a href={"mailto:" + links.email} aria-label="Email">
        <Mail />
      </a>
      <span>
        <MapPin />
        {facts.location}
      </span>
    </div>
  );
}
function Title({ children, n }: { children: string; n: string }) {
  return (
    <div className="section-title">
      <span>{n} /</span>
      <h2>{children}</h2>
      <i />
    </div>
  );
}
export default function Home() {
  return (
    <div className="shell">
      <WorkReveal />
      <section className="hero">
        <div className="intro">
          <div className="availability">
            <i />
            Available full-time from Jan 4, 2027
          </div>
          <h1>
            {facts.name}
            <em>.</em>
          </h1>
          <h2>{facts.role}</h2>
          <p>{facts.bio}</p>
          <div className="buttons">
            <a className="btn primary" href="#projects">
              View work <ArrowDown />
            </a>
            <a className="btn" href={links.pdf} download>
              <Download /> Download résumé
            </a>
          </div>
          <Social />
        </div>
        <OrderFlow />
      </section>
      <section id="projects" className="block">
        <Title n="01">Selected work</Title>
        {facts.projects.slice(0, 3).map((project, i) => {
          const Icon = [ChefHat, Box, Waypoints][i];
          return (
            <article key={project.slug} className={"project p" + i}>
              <div className="copy">
                <div className="kicker">
                  <Icon />
                  {project.category}
                </div>
                <h3>
                  <a href={"/projects/" + project.slug}>{project.name}</a>
                </h3>
                <p>{project.description}</p>
                <strong className="result">{project.result}</strong>
                <div className="tags">
                  {project.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="buttons">
                  <a className="textlink" href={"/projects/" + project.slug}>
                    Case study <ArrowRight />
                  </a>
                  <a href={project.live || project.repo}>
                    {project.live ? "Public preview" : "Source code"}{" "}
                    <ArrowUpRight />
                  </a>
                  {project.demo && (
                    <a href={project.demo}>
                      Runs <ArrowRight />
                    </a>
                  )}
                </div>
              </div>
              <Evidence slug={project.slug} />
            </article>
          );
        })}
        <h3 className="sub">Other projects</h3>
        {facts.projects.slice(3).map((p) => (
          <a className="other" href={p.live || p.repo} key={p.slug}>
            <strong>{p.name}</strong>
            <span>{p.description}</span>
            <ArrowUpRight />
          </a>
        ))}
      </section>
      <section id="experience" className="block">
        <Title n="02">Experience</Title>
        {facts.experience.map((e) => (
          <article key={e.employer} className="job">
            <div>
              <h3>{e.employer}</h3>
              <small>
                {e.period} · {e.location}
              </small>
            </div>
            <div>
              <strong>{e.role}</strong>
              <p>{e.description.join(" ")}</p>
            </div>
          </article>
        ))}
        <h3 className="sub" id="skills">
          Technical expertise
        </h3>
        <dl>
          {facts.skills.map((s) => (
            <div className="skill" key={s.area}>
              <dt>{s.area}</dt>
              <dd>{s.items.join("  ·  ")}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section id="about" className="block">
        <Title n="03">About me</Title>
        <div className="about">
          <h3>
            I’m interested in what happens <em>after the demo works.</em>
          </h3>
          <div>
            <p>
              What happens when a webhook arrives twice, a queue fills up or an
              AI agent gives a confident but wrong answer? I like building
              systems that make those failures easier to catch and explain.
            </p>
            <p>
              I’m finishing my IT degree at Bahria University Islamabad in
              January 2027. Outside my coursework, I’ve led programming sessions
              at YOTA and helped organize workshops with the Google Developer
              Student Club.
            </p>
            <a href="/resume" className="textlink">
              View résumé <ArrowRight />
            </a>
          </div>
        </div>
      </section>
      <section id="contact" className="block contact">
        <Title n="04">Contact</Title>
        <h2>
          Let’s build something reliable<em>.</em>
        </h2>
        <p>
          I’m available for full-time AI and backend roles from January 4, 2027.
        </p>
        <div className="buttons">
          <a className="btn primary" href={"mailto:" + links.email}>
            <Mail />
            {links.email}
          </a>
          <a className="btn" href={links.call}>
            <Calendar />
            Book a call
          </a>
        </div>
        <Social />
      </section>
    </div>
  );
}
