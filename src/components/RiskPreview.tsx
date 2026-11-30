import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import RiskGauge from "./RiskGauge";
import kaget from "../assets/Robots/robot-kaget.webp";

const SAMPLE_SCORE = 65;

type Stage = "idle" | "scan" | "flag" | "score";
const ORDER: Stage[] = ["idle", "scan", "flag", "score"];
const reached = (stage: Stage, target: Stage) =>
  ORDER.indexOf(stage) >= ORDER.indexOf(target);

function Flagged({ on, delay, children }: { on: boolean; delay: number; children: string }) {
  return (
    <mark
      style={{ transitionDelay: `${delay}ms` }}
      className={`rounded px-0.5 text-inherit transition-colors duration-500 ${
        on ? "bg-[#FDE2B3]" : "bg-transparent"
      }`}
    >
      {children}
    </mark>
  );
}

export default function RiskPreview() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<Stage>("idle");

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: number[] = [];

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (reduced) return setStage("score");
        setStage("scan");
        timers.push(window.setTimeout(() => setStage("flag"), 650));
        timers.push(window.setTimeout(() => setStage("score"), 1050));
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  const flagged = reached(stage, "flag");
  const scored = reached(stage, "score");

  return (
    <div
      ref={rootRef}
      className="grid w-full items-center justify-items-center gap-12 lg:grid-cols-[1fr_auto_1fr] lg:pl-24 lg:gap-x-6 lg:gap-y-6"
    >
      <h2 className="max-w-[420px] text-center text-[26px] font-bold leading-tight text-[#446685] sm:text-[32px] lg:col-start-1 lg:row-start-1 lg:justify-self-end lg:self-end lg:text-left lg:text-[36px]">
        Tempel pesannya, kami tandai bagian yang bahaya
      </h2>

      <div className="relative order-3 my-4 -translate-x-10 lg:order-none lg:my-0 lg:translate-x-0 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:ml-16 lg:mt-0 lg:justify-self-start">
        <img
          src={kaget}
          alt=""
          aria-hidden
          className={`absolute -right-[min(110px,calc(50vw-85px))] bottom-2 z-0 w-44 transition duration-500 ease-[cubic-bezier(0.3,1.4,0.5,1)] sm:-right-20 sm:w-40 lg:-left-28 lg:right-auto lg:w-52 ${
            flagged ? "translate-x-0 rotate-6 opacity-100 lg:-rotate-6" : "-translate-x-12 opacity-0 lg:translate-x-16"
          }`}
        />
        <div className="relative z-10 w-[240px] sm:w-[260px]">
          <RiskGauge value={scored ? SAMPLE_SCORE : 0} size={260} duration={900} colors={["#FBD38D", "#F59E0B"]} />
        </div>
      </div>

      <div className="order-2 flex w-full max-w-[420px] flex-col gap-2 lg:order-none lg:col-start-1 lg:row-start-2 lg:justify-self-end lg:self-start">
        <p className="text-[12px] font-semibold text-[#8FA9C4]">+62 812-xxxx-0917 · nomor tidak dikenal</p>
        <p className="w-fit rounded-[18px] rounded-tl-md bg-white px-4 py-2.5 text-[15px] text-[#26384A] shadow-sm">
          Halo Kak, ini dari CS Program Hadiah.
        </p>
        <div className="relative overflow-hidden rounded-[18px] rounded-tl-md bg-white px-4 pb-2 pt-3 text-[15px] leading-[1.8] text-[#26384A] shadow-md shadow-[#8FA9C4]/25">
          Selamat! Kamu dapat saldo Rp2.500.000.{" "}
          <Flagged on={flagged} delay={0}>Klaim sebelum jam 12</Flagged>, lalu{" "}
          <Flagged on={flagged} delay={150}>kirim kode OTP</Flagged> ke{" "}
          <Flagged on={flagged} delay={300}>bit.ly/klaim-dana</Flagged>
          <p className="text-right text-[11px] text-[#8FA9C4]">09.41</p>
          {stage === "scan" && (
            <span aria-hidden className="cs-scanline pointer-events-none absolute inset-x-0 top-0 h-10" />
          )}
        </div>
      </div>

      <svg aria-hidden viewBox="0 0 90 40" className="hidden h-10 w-24 text-[#85B6FF] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:block">
        <path d="M4 26 C 30 6, 55 6, 80 20" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 7" />
        <path d="M70 12 L82 21 L68 27" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      <Link
        to="/analysis"
        className={`order-4 rounded-2xl bg-[#2b86c4] px-7 py-3 lg:order-none font-semibold text-white shadow-lg transition duration-500 hover:-translate-y-0.5 hover:bg-[#47a8e4] hover:shadow-xl lg:col-start-3 lg:row-start-3 lg:ml-16 lg:justify-self-start ${
          scored ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        Coba cek pesanmu
      </Link>
    </div>
  );
}
