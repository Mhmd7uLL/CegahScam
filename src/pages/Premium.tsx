import { useEffect } from "react";
import BackLink from "../components/BackLink";
import piala from "../assets/Robots/robot-piala.webp";

const FREE_FEATURES = [
  "Analisis pesan chat, nomor telepon, dan tangkapan layar",
  "3 laporan darurat lengkap dengan PDF",
  "Riwayat analisis dan laporan",
  "Materi edukasi dan kuis per bab",
];

// Rencana fitur Premium. Isinya masih bisa berubah sebelum rilis.
const PREMIUM_FEATURES = [
  "Laporan darurat tanpa batas jatah",
  "Jatah analisis lebih banyak setiap hari",
  "Riwayat tersimpan lebih lama",
  "Bantuan prioritas saat menyusun laporan",
];

function Check({ muted = false }: { muted?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`mt-0.5 h-[18px] w-[18px] shrink-0 ${muted ? "text-[#5E83A5]" : "text-[#2b86c4]"}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export default function Premium() {
  useEffect(() => {
    document.title = "Paket Premium - CegahScam";
  }, []);

  return (
    <main className="flex w-full flex-1 justify-center px-4 pb-16 pt-24 sm:pt-28">
      <div className="relative w-full max-w-[960px]">
        <div className="mb-4 sm:absolute sm:left-0 sm:top-0 sm:mb-0">
          <BackLink to="/profile" label="Profil" />
        </div>
        <h1 className="text-center text-[26px] font-bold leading-tight text-[#446685] sm:text-[32px] lg:text-[40px]">
          Paket CegahScam
        </h1>
        <p className="mx-auto mt-2 max-w-md text-center text-sm text-[#3F4E5E] sm:text-[15px]">
          Paket Premium belum bisa dibeli. Ini gambaran fitur yang sedang kami siapkan.
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:mt-10 lg:gap-6">
          <section className="flex flex-col rounded-[28px] bg-white/60 px-6 py-7 shadow-md sm:rounded-[36px] sm:px-8 sm:py-8">
            <p className="text-sm font-semibold text-[#5E83A5]">Paket kamu sekarang</p>
            <h2 className="mt-1 text-2xl font-bold text-[#183B56]">Gratis</h2>
            <p className="mt-1 text-sm text-[#3F4E5E]">Cukup untuk cek dan lapor sesekali.</p>

            <ul className="mt-6 flex flex-col gap-3 text-sm text-[#26384A]">
              {FREE_FEATURES.map((feature) => (
                <li key={feature} className="flex gap-2.5">
                  <Check muted />
                  {feature}
                </li>
              ))}
            </ul>

            <p className="mt-auto pt-7 text-center text-sm font-semibold text-[#5E83A5]">
              Sedang kamu pakai
            </p>
          </section>

          <section className="relative flex flex-col overflow-hidden rounded-[28px] bg-white px-6 py-7 shadow-xl shadow-[#446685]/15 ring-2 ring-[#85B6FF] sm:rounded-[36px] sm:px-8 sm:py-8">
            <img
              src={piala}
              alt=""
              aria-hidden="true"
              className="absolute right-4 top-4 h-24 w-auto object-contain sm:right-6 sm:top-5 sm:h-28"
            />
            <p className="w-fit rounded-full bg-[#FFF4E0] px-3 py-1 text-xs font-semibold text-[#9A5B00]">
              Segera hadir
            </p>
            <h2 className="mt-3 text-2xl font-bold text-[#183B56]">Premium</h2>
            <p className="mt-1 max-w-[60%] text-sm text-[#3F4E5E]">
              Harga diumumkan saat paket ini rilis.
            </p>

            <ul className="mt-6 flex flex-col gap-3 text-sm text-[#26384A]">
              <li className="flex gap-2.5 font-semibold">
                <Check />
                Semua fitur paket Gratis
              </li>
              {PREMIUM_FEATURES.map((feature) => (
                <li key={feature} className="flex gap-2.5">
                  <Check />
                  {feature}
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-7">
              <button
                type="button"
                disabled
                className="w-full cursor-not-allowed rounded-2xl bg-[#B9C8DA] py-3 text-sm font-semibold text-white"
              >
                Belum bisa dibeli
              </button>
              <p className="mt-2.5 text-center text-xs text-[#5E83A5]">
                Daftar fitur masih rencana dan bisa berubah.
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
