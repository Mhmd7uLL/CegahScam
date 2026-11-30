import { useEffect } from "react";

export default function useEnterOnView() {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>(
      "[data-stagger], [data-enter], [data-journey], [data-faq]"
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}
