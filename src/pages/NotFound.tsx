import { Link } from "react-router-dom";

import robotTidur from "../assets/Robots/robot-tidur.webp";
import Robot from "../components/Robot";

const quickLinks = [
  {
    to: "/analysis",
    label: "Analisis",
    description: "Periksa pesan, link, nomor, atau tangkapan layar.",
  },
  {
    to: "/emergency",
    label: "Darurat",
    description: "Langkah penanganan kalau kamu sudah jadi korban.",
  },
  {
    to: "/education",
    label: "Edukasi",
    description: "Pelajari modus penipuan dan cara melindungi diri.",
  },
];

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 pb-20 pt-28 sm:px-6 lg:pt-36">
      <section className="reveal relative w-full max-w-3xl overflow-hidden rounded-[32px] bg-white/60 px-5 py-10 text-center shadow-xl sm:rounded-[44px] sm:px-10 sm:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[#A5C6FF]/40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-20 h-56 w-56 rounded-full bg-[#3385FF]/20 blur-3xl"
        />

        <div className="relative">
          <div className="relative mx-auto w-fit">
            <span
              aria-hidden="true"
              className="absolute inset-x-6 bottom-2 h-5 rounded-[50%] bg-[#446685]/15 blur-[4px]"
            />
            <Robot
              src={robotTidur}
              alt="Maskot CegahScam ketiduran sambil memegang peta terbalik"
              motion="bob"
              interactive
              className="relative w-44 object-contain sm:w-52"
            />
          </div>

          <p className="mt-4 text-[13px] font-bold uppercase tracking-[0.2em] text-[#F59E0B]">
            Error 404
          </p>

          <h1 className="mt-2 text-[26px] font-bold leading-tight text-[#26384A] sm:text-[32px] lg:text-[40px]">
            Waduh, robotnya nyasar
          </h1>

          <p className="mx-auto mt-3 max-w-lg text-[14px] leading-relaxed text-[#3F4E5E] sm:text-[15px]">
            Halaman ini tidak ditemukan. Tautannya mungkin salah ketik, sudah
            dipindahkan, atau memang tidak pernah ada. Yuk balik lewat tombol
            di bawah.
          </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/"
              className="w-full rounded-2xl bg-[#2b86c4] px-7 py-3 text-center text-[15px] font-semibold text-white shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-[#47a8e4] hover:shadow-lg sm:w-auto sm:text-base"
            >
              Kembali ke Beranda
            </Link>
            <Link
              to="/analysis"
              className="w-full rounded-2xl bg-white px-7 py-3 text-center text-[15px] font-semibold text-[#2b86c4] shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-[#EAF6FD] hover:shadow-lg sm:w-auto sm:text-base"
            >
              Mulai Analisis
            </Link>
          </div>
        </div>
      </section>

      <div className="mt-6 grid w-full max-w-3xl gap-3 sm:grid-cols-3">
        {quickLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="group rounded-2xl border border-white/70 bg-white/55 p-5 text-left shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#A5C6FF] hover:bg-white hover:shadow-lg"
          >
            <p className="flex items-center gap-2 text-[15px] font-bold text-[#111827]">
              {link.label}
              <span
                aria-hidden="true"
                className="text-[#3385FF] transition-transform duration-200 group-hover:translate-x-0.5"
              >
                →
              </span>
            </p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[#3F4E5E]">
              {link.description}
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}
