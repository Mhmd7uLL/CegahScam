import { useState } from "react";

import robotBenar from "../assets/Robots/robot-senang.webp";
import robotSalah from "../assets/Robots/robot-kaget.webp";
import robotSelesai from "../assets/Robots/robot-jempol.webp";
import robotPiala from "../assets/Robots/robot-piala.webp";

export type QuizQuestion = {
  robot: string;
  from?: string;
  prompt: string;
  options: string[];
  answer: number;
  why: string;
};

type ChapterQuizProps = {
  title: string;
  questions: QuizQuestion[];
};

function verdict(score: number, total: number) {
  if (score === total) return "Sempurna! Bab ini udah kamu kuasai.";
  if (score >= total - 1) return "Mantap, tinggal dikit lagi.";
  if (score >= total / 2) return "Lumayan! Baca sekali lagi biar makin jeli.";
  return "Nggak apa-apa, justru ini gunanya latihan. Yuk baca lagi bab ini.";
}

export default function ChapterQuiz({ title, questions }: ChapterQuizProps) {
  const [index, setIndex] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const done = index >= questions.length;
  const q = questions[Math.min(index, questions.length - 1)];
  const right = pick !== null && pick === q.answer;
  const robot = pick === null ? q.robot : right ? robotBenar : robotSalah;

  const answer = (i: number) => {
    if (pick !== null) return;
    setPick(i);
    if (i === q.answer) setScore((n) => n + 1);
  };
  const next = () => {
    setPick(null);
    setIndex((i) => i + 1);
  };
  const reset = () => {
    setPick(null);
    setIndex(0);
    setScore(0);
  };

  return (
    <div data-enter="up" className="mt-8 rounded-[28px] bg-white/70 p-5 shadow-sm sm:p-7 lg:mt-10 lg:px-10">
      <div className="flex items-center justify-between gap-3">
        <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#F59E0B]">{title}</span>
        {!done && (
          <span className="flex shrink-0 gap-1.5" aria-label={`Soal ${index + 1} dari ${questions.length}`}>
            {questions.map((_, i) => (
              <span
                key={i}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index ? "w-6 bg-[#2b86c4]" : i < index ? "w-2 bg-[#85B6FF]" : "w-2 bg-[#446685]/15"
                }`}
              />
            ))}
          </span>
        )}
      </div>

      {done ? (
        <div key="done" className="cs-swap mt-4 flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
          <img src={score === questions.length ? robotPiala : robotSelesai} alt="" aria-hidden className="h-28 w-28 shrink-0 object-contain sm:h-32 sm:w-32" />
          <div>
            <p className="text-[30px] font-black leading-none text-[#2b86c4]">
              {score}/{questions.length}
            </p>
            <p className="mt-2 text-[15px] font-semibold text-[#26384A]">{verdict(score, questions.length)}</p>
            <button
              type="button"
              onClick={reset}
              className="mt-4 rounded-2xl bg-[#2b86c4] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#47a8e4]"
            >
              Main lagi
            </button>
          </div>
        </div>
      ) : (
        <div key={index} className="cs-swap mt-4 flex flex-col items-center gap-5 sm:flex-row sm:items-start sm:gap-6">
          <img
            key={robot}
            src={robot}
            alt=""
            aria-hidden
            className="cs-swap h-28 w-28 shrink-0 object-contain sm:h-32 sm:w-32"
          />
          <div className="w-full">
            {q.from ? (
              <div className="max-w-xl rounded-2xl rounded-tl-none bg-white px-4 py-3 shadow-sm">
                <p className="text-[11px] font-semibold text-[#52789A]">{q.from}</p>
                <p className="mt-0.5 text-[14.5px] leading-snug text-[#26384A] sm:text-[15px]">{q.prompt}</p>
              </div>
            ) : (
              <p className="max-w-xl text-[15px] font-semibold leading-snug text-[#26384A] sm:text-[17px]">{q.prompt}</p>
            )}

            <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
              {q.options.map((opt, i) => {
                const state =
                  pick === null
                    ? "bg-white text-[#2b86c4] hover:-translate-y-0.5 hover:bg-[#EAF6FD]"
                    : i === q.answer
                      ? "bg-[#DCFCE7] text-[#15803D] ring-2 ring-[#86EFAC]"
                      : i === pick
                        ? "bg-[#FFEDD5] text-[#C2410C] ring-2 ring-[#FDBA74]"
                        : "bg-white/60 text-[#94A3B8]";
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={pick !== null}
                    onClick={() => answer(i)}
                    className={`rounded-2xl px-5 py-2.5 text-sm font-semibold shadow-md transition ${state}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {pick !== null && (
              <div role="status" className="cs-swap mt-4">
                <p className="max-w-2xl text-[14px] leading-relaxed text-[#3F4E5E]">
                  <span className={`font-bold ${right ? "text-[#15803D]" : "text-[#C2410C]"}`}>
                    {right ? "Tepat! " : "Hampir kena! "}
                  </span>
                  {q.why}
                </p>
                <button
                  type="button"
                  onClick={next}
                  className="mt-3 rounded-2xl bg-[#2b86c4] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#47a8e4]"
                >
                  {index === questions.length - 1 ? "Lihat skor" : "Soal berikutnya"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
