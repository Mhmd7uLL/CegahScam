import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

import body1 from "../assets/Robots/robot-toa.webp";
import body2 from "../assets/Robots/robot-kedip.webp";
import Robot from "../components/Robot";
import rMikir from "../assets/Robots/robot-mikir.webp";
import rHp from "../assets/Robots/robot-hp.webp";
import rLaptop from "../assets/Robots/robot-laptop.webp";
import rTelepon from "../assets/Robots/robot-telepon.webp";
import rChat from "../assets/Robots/robot-chat.webp";
import HomeHero from "../components/HomeHero";
import RiskPreview from "../components/RiskPreview";
import useEnterOnView from "../hooks/useEnterOnView";

const REPORT_STEPS = [
  { title: "Pilih kasus", body: "Penipuan keuangan atau kebocoran data pribadi." },
  { title: "Penanganan", body: "Ikuti langkah darurat yang disusun sesuai kasusmu." },
  { title: "Hasil laporan", body: "Kronologi dan draf laporan siap disalin atau diunduh PDF." },
];

const JOURNEY = [
  { img: rMikir, title: "Curiga", body: "Dapat pesan aneh dari nomor yang nggak kamu kenal." },
  { img: rHp, title: "Cek", body: "Tempel pesan, nomor, atau screenshot. Bagian yang janggal langsung ditandai." },
  { img: rLaptop, title: "Tahu langkahnya", body: "Tiap hasil disertai apa yang perlu kamu lakukan sekarang." },
  { img: rTelepon, title: "Lapor", body: "Draf laporan dan kontak resmi sudah disiapkan. Tinggal kirim." },
];

const FAQS: [string, string][] = [
  ["Apa itu CegahScam?", "Platform yang membantu kamu mengenali, menganalisis, dan menangani risiko penipuan digital."],
  ["Apakah CegahScam langsung melaporkan kasus saya?", "Tidak. CegahScam membantumu menyusun kronologi dan langkah penanganan, lalu kamu sendiri yang melapor ke instansi resmi yang disarankan."],
  ["CegahScam bisa digunakan untuk kasus apa saja?", "Penipuan jual beli online, investasi bodong, pinjaman ilegal, pembocoran data pribadi, pembajakan akun, sampai penipuan lewat telepon dan chat."],
  ["Apa saja yang bisa dianalisis?", "Nomor telepon, pesan chat, tautan mencurigakan, serta tangkapan layar percakapan atau bukti transfer."],
  ["Kapan saya harus menggunakan Darurat?", "Kalau kamu sudah mengalami kerugian atau data pribadimu bocor, supaya langkah penanganan bisa segera dilakukan."],
];

export default function Home() {
  const [openFAQ, setOpenFAQ] = useState(0);
  const [typing, setTyping] = useState(false);
  const [chatStarted, setChatStarted] = useState(false);
  const [asked, setAsked] = useState(0);
  const typingTimer = useRef<number | undefined>(undefined);
  const faqRef = useRef<HTMLDivElement>(null);

  function startTyping(ms: number) {
    window.clearTimeout(typingTimer.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setTyping(true);
    typingTimer.current = window.setTimeout(() => setTyping(false), ms);
  }

  function askFAQ(index: number) {
    if (index === openFAQ) return;
    setOpenFAQ(index);
    setAsked((value) => value + 1);
    startTyping(650);
  }

  // Percakapan pertama baru dimulai saat bagian FAQ terlihat.
  useEffect(() => {
    const node = faqRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setChatStarted(true);
        startTyping(1300);
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      window.clearTimeout(typingTimer.current);
    };
  }, []);
  useEnterOnView();

  return (
    <div className="flex w-full flex-col items-center gap-14 overflow-x-clip px-5 pb-20 pt-24 sm:gap-20 lg:pt-28">
      <HomeHero />

      <section id="preview-section" className="reveal w-full max-w-6xl lg:flex lg:min-h-[calc(100dvh-7rem)] lg:flex-col lg:justify-center">
        <RiskPreview />
      </section>

      <section
        id="body1-section"
        className="reveal w-full max-w-6xl lg:flex lg:min-h-[calc(100dvh-7rem)] lg:flex-col lg:justify-center"
      >
        <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
          <div data-enter="up" className="flex flex-col items-center text-center lg:flex-row lg:items-center lg:gap-6 lg:text-left">
            <Robot
              src={body1}
              alt="Maskot CegahScam memegang toa"
              motion="sway"
              interactive
              className="w-52 shrink-0 object-contain sm:w-64 lg:w-64"
            />
            <div className="mt-4 lg:mt-0">
              <h2 className="text-[26px] font-bold leading-tight text-[#446685] sm:text-[32px] lg:text-[38px]">
                Apakah kamu terkena penipuan?
              </h2>
              <p className="mt-2 text-[14px] text-[#3F4E5E] sm:text-[15px]">
                Kami pandu sampai laporanmu siap dikirim ke pihak berwajib.
              </p>
              <Link
                to="/emergency"
                className="mt-6 hidden rounded-2xl lg:inline-block bg-[#2b86c4] px-7 py-3 font-semibold text-white shadow-lg transition duration-200 hover:-translate-y-0.5 hover:bg-[#47a8e4] hover:shadow-xl"
              >
                Laporkan
              </Link>
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-md flex-col gap-5">
          <div className="rounded-[28px] bg-white px-6 py-7 shadow-md sm:px-8">
          <p className="mb-5 text-[13px] font-semibold uppercase tracking-wider text-[#2b86c4]">
            Alurnya ada 3 langkah
          </p>
          <ol data-stagger className="flex flex-col">
            {REPORT_STEPS.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex flex-col items-center">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2b86c4] font-bold text-white shadow-md">
                    {i + 1}
                  </span>
                  {i < REPORT_STEPS.length - 1 && (
                    <span aria-hidden className="w-0 flex-1 border-l-2 border-dashed border-[#85B6FF]" />
                  )}
                </span>
                <span className={i < REPORT_STEPS.length - 1 ? "pb-8" : ""}>
                  <span className="block pt-1.5 text-[17px] font-bold text-[#26384A]">{step.title}</span>
                  <span className="mt-1 block text-[14px] leading-relaxed text-[#3F4E5E]">{step.body}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-6 border-t border-[#E3ECF5] pt-4 text-[13px] leading-relaxed text-[#5B6B7B]">
            Laporan tidak terkirim otomatis. Kamu yang memutuskan kapan dan ke mana melapor.
          </p>
          </div>
          <Link
            to="/emergency"
            className="block rounded-2xl bg-[#2b86c4] py-3.5 text-center font-semibold text-white shadow-lg transition duration-200 hover:bg-[#47a8e4] active:scale-[0.98] lg:hidden"
          >
            Laporkan sekarang
          </Link>
          </div>
        </div>
      </section>

      <div
        id="body3-section"
        className="reveal w-full max-w-6xl lg:flex lg:min-h-[calc(100dvh-7rem)] lg:flex-col lg:justify-center"
      >
        <div className="flex flex-col gap-8 lg:gap-10">
          <h1 className="text-center text-[26px] font-bold leading-tight text-[#446685] sm:text-[32px] lg:text-[40px] lg:mb-4">
            Ingin periksa atau belajar dulu?
          </h1>
          <div className="relative mx-auto flex w-full max-w-[900px] flex-col items-center gap-8 md:min-h-[430px] md:block md:gap-6">
            <div className="pointer-events-none absolute left-1/2 top-[10px] hidden aspect-square w-[400px] -translate-x-1/2 rounded-full border border-[#ADCEFF]/60 bg-[#ADCEFF]/10 md:block">
              <div className="absolute inset-[25px] rounded-full border border-[#ADCEFF]/50 bg-[#ADCEFF]/10">
                <div className="absolute inset-[40px] rounded-full border border-[#ADCEFF]/40 bg-[#ADCEFF]/10" />
              </div>
            </div>

            <div data-enter="left" className="relative z-20 flex w-full max-w-[280px] flex-col gap-3 md:absolute md:left-0 md:top-0 md:w-60">
              <div className="flex h-16 items-center justify-center rounded-[25px] bg-[#2b86c4] text-[22px] font-bold text-white shadow-sm sm:h-20 sm:text-[25px]">
                PERIKSA
              </div>

              <div className="flex min-h-[180px] flex-col items-center justify-center gap-3 rounded-[25px] bg-white px-6 py-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
                <p className="text-center text-sm font-bold">
                  Cek pesan, link, nomor, atau gambar untuk mengetahui apakah
                  terlihat mencurigakan.
                </p>

                <Link
                  to="/analysis"
                  className="w-35 rounded-[40px] bg-[#47a8e4] py-2 text-center font-bold text-white transition duration-200 hover:bg-[#85B6FF]"
                >
                  Analisis
                </Link>
              </div>
            </div>

            <div className="relative z-10 md:absolute md:left-1/2 md:top-[20px] md:-translate-x-1/2">
              <Robot
                src={body2}
                alt="Maskot CegahScam"
                motion="bob"
                interactive
                className="h-45 w-45 object-contain sm:h-72 sm:w-72 md:h-[300px] md:w-[300px]"
              />
            </div>

            <div data-enter="right" className="relative z-20 flex w-full max-w-[280px] flex-col gap-3 md:absolute md:right-0 md:top-[170px] md:w-60">
              <div className="flex h-16 items-center justify-center rounded-[25px] bg-[#2b86c4] text-[22px] font-bold text-white shadow-sm sm:h-20 sm:text-[25px]">
                BELAJAR
              </div>

              <div className="flex min-h-[180px] flex-col items-center justify-center gap-3 rounded-[25px] bg-white px-6 py-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
                <p className="text-center text-sm font-bold">
                  Pelajari berbagai modus penipuan yang sering terjadi dan tips
                  untuk melindungi diri.
                </p>

                <Link
                  to="/education"
                  className="w-35 rounded-[40px] bg-[#47a8e4] py-2 text-center font-bold text-white transition duration-200 hover:bg-[#85B6FF]"
                >
                  Edukasi
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section id="why-section" className="reveal w-full max-w-6xl lg:flex lg:min-h-[calc(100dvh-7rem)] lg:flex-col lg:justify-center">
        <div className="text-center">
          <h2 className="text-[26px] font-bold leading-tight text-[#446685] sm:text-[32px] lg:text-[40px]">
            Kenapa CegahScam?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-[14px] leading-relaxed text-[#3F4E5E] sm:text-base">
            Satu tempat, dari pesan pertama yang bikin curiga sampai laporanmu
            siap dikirim.
          </p>
        </div>
        <div className="mt-8 rounded-[32px] bg-white/50 px-5 py-8 shadow-md sm:rounded-[44px] sm:px-8 sm:py-10 lg:px-12">

        <div data-journey className="relative mx-auto max-w-[720px] md:max-w-none">
          <svg aria-hidden viewBox="0 0 100 140" preserveAspectRatio="none" className="cs-journey-path absolute inset-x-0 top-0 hidden h-[140px] w-full text-[#85B6FF] md:block">
            <path
              d="M12.5 56 C 25 56, 25 136, 37.5 136 C 50 136, 50 56, 62.5 56 C 75 56, 75 136, 87.5 136"
              fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="5 7" vectorEffect="non-scaling-stroke"
            />
          </svg>
          <ol className="relative md:grid md:grid-cols-4 md:gap-6">
            {JOURNEY.map((step, i) => {
              const flip = i % 2 === 1;
              return (
                <li
                  key={step.title}
                  style={{ "--i": i } as React.CSSProperties}
                  className={`cs-journey-step ${flip ? "md:mt-20" : ""}`}
                >
                  {i > 0 && (
                    <svg aria-hidden viewBox="0 0 100 20" preserveAspectRatio="none" className="h-8 w-full text-[#85B6FF] md:hidden">
                      <path
                        d={flip ? "M13 0 C 13 12, 87 8, 87 20" : "M87 0 C 87 12, 13 8, 13 20"}
                        fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="5 7" vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  )}
                  <div className={`flex items-center gap-4 md:flex-col md:gap-3 md:text-center ${flip ? "flex-row-reverse text-right" : ""}`}>
                    <span className="cs-journey-bot relative shrink-0">
                      <span aria-hidden className="absolute inset-x-3 -bottom-1 h-3 rounded-[50%] bg-[#446685]/15 blur-[3px]" />
                      <img
                        src={step.img}
                        alt=""
                        aria-hidden
                        className="relative h-24 w-24 object-contain transition-transform duration-300 hover:-translate-y-1.5 hover:rotate-3 md:h-28 md:w-28"
                      />
                      <span
                        aria-hidden
                        className={`cs-journey-num absolute top-0 flex h-7 w-7 items-center justify-center rounded-full bg-[#F59E0B] text-[13px] font-bold text-white shadow-md ring-2 ring-white ${flip ? "-left-1 md:left-auto md:-right-1" : "-right-1"}`}
                      >
                        {i + 1}
                      </span>
                    </span>
                    <span className="max-w-xs">
                      <span className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#F59E0B]">Langkah {i + 1}</span>
                      <span className="mt-0.5 block text-[18px] font-bold text-[#26384A] md:text-[20px]">{step.title}</span>
                      <span className="mt-1 block text-[14px] leading-relaxed text-[#3F4E5E]">{step.body}</span>
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
        </div>
      </section>

      <section id="body4-section" className="reveal w-full max-w-6xl lg:flex lg:min-h-[calc(100dvh-7rem)] lg:flex-col lg:justify-center">
        <h2 className="text-center text-[26px] font-bold leading-tight text-[#446685] sm:text-[32px] lg:text-[40px]">
          Pertanyaan yang sering diajukan
        </h2>
        <p className="mx-auto mt-3 max-w-md text-center text-[14px] leading-relaxed text-[#3F4E5E] sm:text-base">
          Ketuk salah satu pertanyaan, robot kami yang jawab.
        </p>

        <div
          ref={faqRef}
          data-faq
          className="mt-8 grid items-end gap-2 lg:mt-10 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-8"
        >
          <div className="cs-faq-bot relative z-10 hidden w-full lg:block">
            <div key={asked} className={asked > 0 ? "cs-faq-hop" : ""}>
              <Robot
                src={rChat}
                alt="Maskot CegahScam menunjuk ke percakapan"
                motion="bob"
                interactive
                className="w-full object-contain"
              />
            </div>
          </div>

          <div className="cs-faq-card overflow-hidden rounded-[28px] bg-white shadow-xl shadow-[#8FA9C4]/25 sm:rounded-[36px]">
            <div className="flex items-center gap-3 border-b border-[#E3ECF5] px-5 py-4 sm:px-7">
              <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-[#EAF2FF]">
                <img src={rChat} alt="" aria-hidden className="absolute left-1/2 top-[6%] w-[150%] max-w-none -translate-x-[42%]" />
              </span>
              <div className="min-w-0">
                <p className="font-bold text-[#26384A]">Tanya CegahScam</p>
                <p className="text-[12.5px] text-[#5E83A5]">Jawaban singkat untuk pertanyaan yang paling sering masuk</p>
              </div>
            </div>

            <div aria-live="polite" className="flex min-h-[230px] flex-col gap-3 bg-[#F3F8FF] px-4 py-6 sm:px-7">
              {chatStarted && (
              <p
                key={`q-${openFAQ}`}
                className="cs-bubble-right max-w-[85%] self-end rounded-[20px] rounded-br-md bg-[#2b86c4] px-4 py-2.5 text-[15px] font-semibold text-white shadow-sm"
              >
                {FAQS[openFAQ][0]}
              </p>
              )}
              {!chatStarted ? null : typing ? (
                <span
                  aria-label="Robot sedang mengetik"
                  className="cs-bubble-left flex w-fit items-center gap-1.5 rounded-[20px] rounded-bl-md bg-white px-4 py-3.5 shadow-sm [animation-delay:250ms]"
                >
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[#5E83A5]" />
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[#85B6FF] [animation-delay:200ms]" />
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[#ADCEFF] [animation-delay:400ms]" />
                </span>
              ) : (
                <p
                  key={`a-${openFAQ}`}
                  className="cs-bubble-left max-w-[88%] rounded-[20px] rounded-bl-md bg-white px-4 py-3 text-[15px] leading-relaxed text-[#26384A] shadow-sm"
                >
                  {FAQS[openFAQ][1]}
                </p>
              )}
            </div>

            <div className="border-t border-[#E3ECF5] px-4 py-5 sm:px-7">
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-[13px] font-semibold text-[#5E83A5]">Pilih pertanyaan</p>
                <p className="text-[12px] text-[#8FA9C4] lg:hidden">Geser untuk lainnya</p>
              </div>
              <ul
                data-stagger
                className="no-scrollbar -mx-4 mt-3 flex snap-x gap-2 overflow-x-auto px-4 pb-1 sm:-mx-7 sm:px-7 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 lg:pb-0"
              >
                {FAQS.map(([q], i) => {
                  const active = openFAQ === i;
                  return (
                    <li key={q} className="shrink-0 snap-start lg:shrink">
                      <button
                        type="button"
                        aria-pressed={active}
                        onClick={() => askFAQ(i)}
                        className={`whitespace-nowrap rounded-[18px] rounded-br-md border px-3.5 py-2 text-left text-[13.5px] font-semibold transition lg:whitespace-normal duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#47a8e4]/30 ${
                          active
                            ? "border-[#2b86c4] bg-[#2b86c4] text-white"
                            : "border-[#DCE6F2] bg-white text-[#1A56DB] hover:-translate-y-0.5 hover:border-[#85B6FF] hover:bg-[#F3F8FF]"
                        }`}
                      >
                        {q}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
