import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AuthField from "../components/AuthField";
import SelectField from "../components/SelectField";
import Avatar from "../components/Avatar";
import { AVATARS } from "../lib/avatars";
import BackLink from "../components/BackLink";
import { LockIcon, MailIcon, PhoneIcon, UserIcon } from "../components/AuthIcons";
import {
  STATUS_OPTIONS,
  clearProfile,
  missingReportFields,
  readProfile,
  writeProfile,
} from "../lib/profile";
import type { UserProfile } from "../lib/profile";
import { POPUP_ROBOT, confirmPopup, showFileError, showPopup } from "../utils/popup";

type ProfileForm = UserProfile & {
  username: string;
  password: string;
};

const PHOTO_SIZE = 256;

// Potong tengah jadi persegi kecil supaya muat di penyimpanan browser.
function resizePhoto(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      const side = Math.min(image.width, image.height);
      const canvas = document.createElement("canvas");
      canvas.width = PHOTO_SIZE;
      canvas.height = PHOTO_SIZE;
      canvas
        .getContext("2d")
        ?.drawImage(
          image,
          (image.width - side) / 2,
          (image.height - side) / 2,
          side,
          side,
          0,
          0,
          PHOTO_SIZE,
          PHOTO_SIZE,
        );
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.85));
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Gambar tidak bisa dibaca."));
    };
    image.src = url;
  });
}

function toProfile(form: ProfileForm): UserProfile {
  return {
    nama: form.nama,
    email: form.email,
    telepon: form.telepon,
    status: form.status,
    alamat: form.alamat,
    kodePos: form.kodePos,
    kota: form.kota,
    provinsi: form.provinsi,
  };
}

export default function Profile() {
  const { username, avatar, photo, setAvatar, setPhoto, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const fromReport = Boolean(
    (location.state as { needReportData?: boolean } | null)?.needReportData,
  );
  const [pickerOpen, setPickerOpen] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const [initial, setInitial] = useState<ProfileForm>(() => ({
    ...readProfile(username),
    username: username ?? "",
    password: "",
  }));

  const [formData, setFormData] = useState<ProfileForm>(initial);
  const missing = missingReportFields(toProfile(formData));

  const isChanged = (Object.keys(initial) as (keyof ProfileForm)[]).some(
    (key) => formData[key] !== initial[key],
  );

  const set = (key: keyof ProfileForm) => (value: string) =>
    setFormData((current) => ({ ...current, [key]: value }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const email = formData.email.trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      void showPopup({
        robot: POPUP_ROBOT.kaget,
        title: "Email belum benar",
        text: "Periksa lagi penulisan emailmu, contoh: nama@email.com.",
        confirmText: "Perbaiki",
      });
      return;
    }

    // TODO: kirim perubahan profil (termasuk username & kata sandi) ke backend di sini.
    const profile = toProfile(formData);
    if (username) writeProfile(username, profile);
    const saved = { ...formData, password: "" };
    setInitial(saved);
    setFormData(saved);

    void showPopup({
      robot: POPUP_ROBOT.jempol,
      title: "Profil berhasil disimpan",
      text:
        missingReportFields(profile).length === 0
          ? "Data dirimu sudah lengkap dan siap dipakai untuk surat laporan darurat."
          : "Perubahan tersimpan. Lengkapi alamat sebelum mengunduh PDF laporan darurat.",
      autoCloseMs: 3000,
    });
  };

  const handlePhoto = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      void showFileError("Format foto harus JPG, PNG, atau WEBP.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      void showFileError("Ukuran foto maksimal 5 MB.");
      return;
    }

    try {
      setPhoto(await resizePhoto(file));
      setPickerOpen(false);
    } catch {
      void showFileError("Foto tidak bisa dibaca. Coba pilih foto lain.");
    }
  };

  const handleRemovePhoto = async () => {
    const ok = await confirmPopup({
      robot: POPUP_ROBOT.mikir,
      title: "Hapus foto profil?",
      text: "Foto yang kamu unggah akan dihapus dan diganti robot CegahScam.",
      confirmText: "Ya, hapus foto",
      danger: true,
    });
    if (ok) setPhoto(null);
  };

  const handleDeleteAccount = async () => {
    const ok = await confirmPopup({
      robot: POPUP_ROBOT.kaget,
      title: "Yakin mau hapus akun?",
      text: "Seluruh data kamu akan terhapus jika kamu menghapus akun, termasuk data diri, riwayat analisis, dan laporan darurat. Tindakan ini tidak bisa dibatalkan.",
      confirmText: "Ya, hapus akun",
      danger: true,
    });
    if (!ok) return;

    // TODO: panggil endpoint hapus akun di backend di sini.
    if (username) clearProfile(username);
    setPhoto(null);
    navigate("/", { replace: true });
    logout();
    void showPopup({
      robot: POPUP_ROBOT.sapa,
      title: "Akun berhasil dihapus",
      text: "Terima kasih sudah memakai CegahScam. Kamu bisa daftar lagi kapan saja.",
    });
  };

  return (
    <main className="flex w-full flex-1 justify-center px-4 pb-16 pt-24 sm:pt-28">
      <div className="relative w-full max-w-[1160px]">
        <div className="mb-4 sm:absolute sm:left-0 sm:top-0 sm:mb-0">
          <BackLink to="/" label="Beranda" />
        </div>
        <h1 className="text-center text-[26px] font-bold leading-tight text-[#446685] sm:text-[32px] lg:text-[40px]">
          Profil Pengguna
        </h1>
        <p className="mt-2 text-center text-sm text-[#3F4E5E] sm:text-[15px]">
          Perbarui data dirimu supaya laporan lebih mudah diproses
        </p>

        {fromReport && missing.length > 0 && (
          <div
            role="status"
            className="mx-auto mt-6 max-w-[720px] rounded-2xl bg-[#FFF4E0] px-4 py-3 text-center text-sm text-[#7A4A00]"
          >
            Lengkapi {missing.join(", ").toLowerCase()} dulu, lalu kembali ke laporanmu untuk mengunduh PDF.
          </div>
        )}

        <div className="mt-8 grid gap-5 lg:mt-10 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:items-start lg:gap-6">
          {/* Kartu akun */}
          <aside className="flex flex-col items-center rounded-[28px] bg-white/60 px-6 py-6 lg:py-8 text-center shadow-md sm:rounded-[44px] lg:row-span-2 lg:sticky lg:top-28">
            <button
              type="button"
              onClick={() => setPickerOpen((value) => !value)}
              aria-expanded={pickerOpen}
              aria-controls="avatar-picker"
              aria-label="Ganti foto profil"
              className="group relative rounded-full bg-white p-[3px] shadow-lg shadow-[#446685]/15 transition duration-200 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#47a8e4]/30"
            >
              <Avatar className="h-24 w-24 transition-transform duration-200 group-hover:scale-[1.03] lg:h-28 lg:w-28" />
              <span className="absolute bottom-0.5 right-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#47a8e4] text-white shadow-md ring-2 ring-white">
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-4-4L4 16v4Z" />
                  <path d="m13.5 6.5 4 4" />
                </svg>
              </span>
            </button>

            {pickerOpen && (
              <div
                id="avatar-picker"
                className="mt-4 w-full animate-fade-in rounded-2xl bg-white px-3 py-3.5 shadow-md"
              >
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handlePhoto}
                  className="sr-only"
                  tabIndex={-1}
                  aria-hidden="true"
                />
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="flex-1 rounded-xl bg-[#2b86c4] px-3 py-2 text-sm font-semibold text-white transition hover:bg-[#1f6fa8] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#47a8e4]/30"
                  >
                    Unggah foto
                  </button>
                  {photo && (
                    <button
                      type="button"
                      onClick={handleRemovePhoto}
                      className="rounded-xl px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-200"
                    >
                      Hapus foto
                    </button>
                  )}
                </div>
                <p className="mt-4 text-sm font-bold text-[#446685]">Atau pilih robot</p>
                <div
                  role="radiogroup"
                  aria-label="Pilihan foto profil"
                  className="mt-3 grid grid-cols-5 gap-1.5"
                >
                  {AVATARS.map((option) => {
                    const selected = !photo && option.id === avatar;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        aria-label={option.label}
                        title={option.label}
                        onClick={() => setAvatar(option.id)}
                        className={`rounded-full p-[3px] transition duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#47a8e4]/30 ${
                          selected ? "ring-2 ring-[#47a8e4]" : "ring-1 ring-[#B9C8DA]/60"
                        }`}
                      >
                        <Avatar variant={option.id} className="aspect-square w-full" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <p className="mt-4 max-w-full break-words text-lg font-bold text-[#446685]">
              {initial.nama || username || "Pengguna"}
            </p>
            <p className="mt-1 max-w-full break-words text-sm text-[#3F4E5E]">
              {initial.nama ? username : "Akun CegahScam"}
            </p>

            <div className="mt-6 flex w-full flex-col gap-2.5">
              <Link
                to="/history"
                className="rounded-2xl bg-white py-2.5 text-sm font-semibold text-[#446685] shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-[#F5F7FA] hover:shadow-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#47a8e4]/25"
              >
                Lihat riwayat
              </Link>
              <button
                type="button"
                onClick={handleDeleteAccount}
                className="rounded-2xl py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-200"
              >
                Hapus pengguna
              </button>
            </div>

            <div className="mt-6 w-full rounded-2xl bg-[#EAF2FF] px-4 py-4 text-left">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#446685]">
                Paket kamu
              </p>
              <p className="mt-1 text-base font-bold text-[#183B56]">Gratis</p>
              <p className="mt-0.5 text-sm text-[#3F4E5E]">
                Termasuk 3 laporan gratis.
              </p>
              <Link
                to="/premium"
                className="mt-3 block w-full rounded-xl bg-white/80 py-2 text-center text-sm font-semibold text-[#446685] transition hover:bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#47a8e4]/25"
              >
                Lihat paket Premium
              </Link>
            </div>
          </aside>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <section className="rounded-[28px] bg-white/60 px-5 py-7 shadow-md sm:rounded-[44px] sm:px-9 sm:py-9">
              <h2 className="text-xl font-bold leading-tight text-[#446685] sm:text-2xl">
                Data diri
              </h2>

              <div className="mt-5 flex flex-col gap-4">
                <AuthField
                  label="Nama lengkap"
                  value={formData.nama}
                  onChange={set("nama")}
                  placeholder="Nama lengkapmu sesuai KTP"
                  autoComplete="name"
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <AuthField
                    label="Email"
                    type="email"
                    value={formData.email}
                    onChange={set("email")}
                    icon={<MailIcon className="h-[18px] w-[18px]" />}
                    placeholder="nama@email.com"
                    autoComplete="email"
                    inputMode="email"
                  />
                  <AuthField
                    label="Nomor telepon"
                    type="tel"
                    value={formData.telepon}
                    onChange={set("telepon")}
                    icon={<PhoneIcon className="h-[18px] w-[18px]" />}
                    placeholder="08xxxxxxxxxx"
                    autoComplete="tel"
                    inputMode="tel"
                  />
                </div>
                <SelectField
                  label="Status"
                  value={formData.status}
                  onChange={set("status")}
                  options={STATUS_OPTIONS}
                  placeholder="Pilih status"
                />
                <AuthField
                  label="Alamat"
                  value={formData.alamat}
                  onChange={set("alamat")}
                  placeholder="Nama jalan, nomor rumah, RT/RW"
                  autoComplete="street-address"
                />
                <div className="grid gap-4 sm:grid-cols-3">
                  <AuthField
                    label="Kode pos"
                    value={formData.kodePos}
                    onChange={set("kodePos")}
                    placeholder="Kode pos"
                    autoComplete="postal-code"
                    inputMode="numeric"
                  />
                  <AuthField
                    label="Kota"
                    value={formData.kota}
                    onChange={set("kota")}
                    placeholder="Kota tinggalmu"
                    autoComplete="address-level2"
                  />
                  <AuthField
                    label="Provinsi"
                    value={formData.provinsi}
                    onChange={set("provinsi")}
                    placeholder="Provinsimu"
                    autoComplete="address-level1"
                  />
                </div>
              </div>
            </section>

            <section className="rounded-[28px] bg-white/60 px-5 py-7 shadow-md sm:rounded-[44px] sm:px-9 sm:py-9">
              <h2 className="text-xl font-bold leading-tight text-[#446685] sm:text-2xl">
                Informasi akun
              </h2>

              <div className="mt-5 flex flex-col gap-4">
                <AuthField
                  label="Username"
                  value={formData.username}
                  onChange={set("username")}
                  icon={<UserIcon className="h-[18px] w-[18px]" />}
                  placeholder="Username"
                  autoComplete="username"
                />
                <AuthField
                  label="Kata sandi baru"
                  type="password"
                  value={formData.password}
                  onChange={set("password")}
                  icon={<LockIcon className="h-[18px] w-[18px]" />}
                  placeholder="Kosongkan jika tidak diganti"
                  autoComplete="new-password"
                />
              </div>
            </section>

            <button
              type="submit"
              disabled={!isChanged}
              className="w-full self-end rounded-2xl bg-[#47a8e4] px-8 py-3 text-sm font-semibold text-white shadow-lg transition duration-200 hover:-translate-y-0.5 hover:bg-[#85B6FF] hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#47a8e4]/25 disabled:translate-y-0 disabled:cursor-not-allowed disabled:bg-[#B9C8DA] disabled:shadow-none sm:w-auto"
            >
              Simpan perubahan
            </button>
          </form>

        </div>
      </div>
    </main>
  );
}
