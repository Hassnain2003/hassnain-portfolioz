"use client";
import { useEffect } from "react";

export function WorkReveal() {
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (boundingClientRect.top > 0 && !target.matches(":focus-within"))
          target.classList.add("arrive");
      }
    });
    const items = document.querySelectorAll(
      "main .block :is(.section-title, .project, .job, .about, .other, .skill), main .contact > h2",
    );
    for (const item of items) {
      if (item.getBoundingClientRect().top >= window.innerHeight)
        observer.observe(item);
    }
    return () => observer.disconnect();
  }, []);

  return null;
}
