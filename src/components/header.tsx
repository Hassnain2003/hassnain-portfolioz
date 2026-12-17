"use client";
import Link from "next/link";

import { useState, useRef, useEffect } from "react";
import { ArrowUpRight, Menu, X, Command, ArrowRight } from "lucide-react";
import { facts } from "@/data/facts";
const nav = [
  ["Work", "/#projects"],
  ["Experience", "/#experience"],
  ["About", "/#about"],
  ["Contact", "/#contact"],
];
export function Header() {
  const [show, setShow] = useState(false);
  const modal = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    function keys(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        modal.current?.showModal();
      }
      if (e.key === "Escape") setShow(false);
    }
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  }, []);
  return (
    <header className="header">
      <div className="shell bar">
        <Link
          className="logo"
          href="/"
          aria-label="Hassnain Abbas home"
          onClick={() => setShow(false)}
        >
          <svg
            width="54"
            height="34"
            viewBox="0 0 54 34"
            fill="currentColor"
            aria-hidden
          >
            <path
              d="M8 4h6L11 14h9l3-10h6l-8 26h-6l3-10H9L6 30H0ZM23 30 37 4h6l3 26h-6l-.5-5h-8L29 30zm11-10h5l-.7-8Z"
              fillRule="evenodd"
            />
            <circle cx="51" cy="27" r="3" fill="#709aff" />
          </svg>
        </Link>
        <nav id="nav" aria-label="Main" className={show ? "expanded" : ""}>
          {nav.map(([label, url]) => (
            <a key={url} href={url} onClick={() => setShow(false)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="tools">
          <button
            className="shortcut"
            title="Quick navigation (Ctrl or Command + K)"
            aria-label="Quick navigation"
            onClick={() => modal.current?.showModal()}
          >
            <Command size={14} />K
          </button>
          <a className="btn small" href={"mailto:" + facts.links.email}>
            Let’s talk <ArrowUpRight />
          </a>
          <button
            className="hamb"
            aria-expanded={show}
            aria-controls="nav"
            aria-label={show ? "Close menu" : "Open menu"}
            onClick={() => setShow(!show)}
          >
            {show ? <X /> : <Menu />}
          </button>
        </div>
        <dialog
          ref={modal}
          aria-label="Quick navigation"
          onClick={(e) => {
            if (e.target === modal.current) modal.current.close();
          }}
        >
          <section>
            <div className="row">
              <strong>Go to</strong>
              <button
                aria-label="Close navigation"
                onClick={() => modal.current?.close()}
              >
                <X />
              </button>
            </div>
            {[
              ...nav,
              ...facts.projects
                .slice(0, 3)
                .map((p) => [p.name, "/projects/" + p.slug]),
              ["Résumé", "/resume"],
              ["Book a call", facts.links.call],
            ].map(([label, url]) => (
              <a
                href={url}
                key={url}
                onClick={() => {
                  modal.current?.close();
                  setShow(false);
                }}
              >
                {label}
                <ArrowRight />
              </a>
            ))}
          </section>
        </dialog>
      </div>
    </header>
  );
}
