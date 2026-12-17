import type { Metadata } from "next";
import { Header } from "@/components/header";
import { ChatWidget } from "@/components/chat-widget";
import { site } from "@/data/site";
import { facts } from "@/data/facts";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s · Hassnain Abbas" },
  description: site.description,
  icons: { icon: "/favicon.svg" },
  twitter: { card: "summary_large_image" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: facts.name,
              jobTitle: facts.role,
              url: site.url,
              sameAs: [facts.links.github, facts.links.linkedin],
            }),
          }}
        />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <noscript>
          <style>
            {".flow figcaption,#chat-toggle,.shortcut,.hamb{display:none}"}
          </style>
        </noscript>
        <Header />
        <main id="main">{children}</main>
        <footer className="shell row">
          <span>© 2026 {facts.name}</span>
          <a href="#main">Back to top ↑</a>
        </footer>
        <ChatWidget />
      </body>
    </html>
  );
}
