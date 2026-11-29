import { Link } from "react-router-dom";
import detektif from "../assets/Robots/robot-detektif.webp";
import Robot from "./Robot";

const LINES = ["Mau mencegah?", "Lagi curiga?", "Atau sudah kena?"];

const BUTTONS = [
  { to: "/analysis", label: "Analisis", main: true, alert: false },
  { to: "/education", label: "Edukasi", main: false, alert: false },
  { to: "/emergency", label: "Darurat", main: false, alert: true },
];

export default function HomeHero() {
  return (
    <section
      id="Hero-section"
      className="relative w-full max-w-[1160px] lg:flex lg:min-h-[calc(100dvh-9rem)] lg:flex-col lg:justify-center"
    >
      <div className="relative grid w-full gap-4 overflow-hidden rounded-[32px] bg-white/50 px-5 py-10 shadow-md sm:rounded-[44px] sm:px-10 lg:min-h-[480px] lg:grid-cols-2 lg:items-center lg:gap-4 lg:px-16 lg:py-6">
        <div className="relative z-10 order-2 text-center lg:order-none lg:text-left">
          <h1 className="text-[34px] font-bold leading-[1.08] tracking-tight text-[#26384A] sm:text-[44px] lg:text-[54px]">
            {LINES.map((line, i) => (
              <span key={line} className="cs-line">
                <span style={{ animationDelay: `${0.1 + i * 0.14}s` }}>
                  {i === 1 ? (
                    <span className="relative inline-block">
                      {line}
                      <svg aria-hidden viewBox="0 0 300 24" preserveAspectRatio="none" className="absolute -bottom-1 left-0 h-[0.32em] w-full overflow-visible">
                        <path className="cs-draw" d="M4 16 C 60 4, 120 22, 180 10 S 270 8, 296 14" fill="none" stroke="#F59E0B" strokeWidth="7" strokeLinecap="round" />
                      </svg>
                    </span>
                  ) : (
                    line
                  )}
                </span>
              </span>
            ))}
          </h1>

          <p
            className="cs-enter mx-auto mt-4 max-w-sm text-[15px] leading-relaxed text-[#3F4E5E] sm:text-[17px] lg:mx-0"
            style={{ animationDelay: "0.6s" }}
          >
            Dari rasa ragu sampai tahu harus berbuat apa.
          </p>

          <div
            className="cs-enter mt-7 grid grid-cols-3 gap-2.5 sm:flex sm:justify-center sm:gap-3 lg:justify-start"
            style={{ animationDelay: "0.75s" }}
          >
            {BUTTONS.map((b) => (
              <Link
                key={b.to}
                to={b.to}
                className={`rounded-2xl px-3 py-3 text-[15px] sm:min-w-[110px] sm:px-6 sm:text-base text-center font-semibold shadow-md transition duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
                  b.main
                    ? "bg-[#2b86c4] text-white hover:bg-[#47a8e4]"
                    : b.alert
                      ? "bg-white text-[#C2410C] hover:bg-[#FFF3E0]"
                      : "bg-white text-[#2b86c4] hover:bg-[#EAF6FD]"
                }`}
              >
                {b.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="relative order-1 mx-auto h-[330px] w-full max-w-[440px] sm:h-[400px] lg:order-none lg:h-[460px]">
          <div
            aria-hidden
            className="cs-enter-scale absolute left-1/2 top-1/2 aspect-square w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#D6E8FF_0%,rgba(214,232,255,0)_70%)]"
          />

          <span aria-hidden className="cs-ring absolute bottom-[18%] left-1/2 aspect-square w-[70%] -translate-x-1/2 rounded-full border-2 border-[#85B6FF]" />
          <span aria-hidden className="cs-ring cs-ring-2 absolute bottom-[18%] left-1/2 aspect-square w-[70%] -translate-x-1/2 rounded-full border border-[#85B6FF]" />
          <div className="cs-robot-in absolute bottom-0 left-1/2 w-[58%] max-w-[230px] -translate-x-1/2 sm:w-[74%] sm:max-w-none">
            <div className="cs-inspect relative origin-bottom">
              <Robot src={detektif} alt="Robot CegahScam memeriksa pesan" motion="float" interactive className="w-full object-contain" />
              <span aria-hidden className="pointer-events-none absolute left-[22%] top-[17%] aspect-square w-[27%] overflow-hidden rounded-full">
                <span className="cs-glint absolute inset-y-0 -left-1/2 w-1/3 rotate-12 bg-white/70 blur-[2px]" />
              </span>
            </div>
          </div>

          <div className="cs-card-in absolute left-2 top-2 w-[60%] max-w-[230px]" style={{ animationDelay: "0.9s" }}>
            <div className="cs-drift relative rounded-xl rounded-tl-none bg-white px-3 pb-1.5 pt-2 text-left shadow-md">
              <span aria-hidden className="absolute -left-2 top-0 h-0 w-0 border-r-[10px] border-t-[10px] border-r-white border-t-transparent" />
              <p className="text-[11px] font-semibold text-[#C2410C]">CS Hadiah Resmi</p>
              <p className="text-[12.5px] leading-snug text-[#26384A]">
                Kak, kirim kode OTP yg barusan masuk ya, buat klaim hadiahnya
              </p>
              <p className="mt-0.5 text-right text-[10px] text-[#8FA9C4]">09.41</p>

              <span className="cs-stamp absolute -bottom-6 -right-5" style={{ animationDelay: "1.6s" }}>
                <span className="block rotate-[-10deg] rounded-md border-[2.5px] border-[#E0531F] bg-white/90 px-2 py-0.5 text-[13px] font-black uppercase tracking-[0.12em] text-[#E0531F]">
                  Waspada!
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
