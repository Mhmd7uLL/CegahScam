import Swal from "sweetalert2";
import robotGembok from "../assets/Robots/robot-gembok.webp";
import robotJempol from "../assets/Robots/robot-jempol.webp";
import robotKaget from "../assets/Robots/robot-kaget.webp";
import robotMikir from "../assets/Robots/robot-mikir.webp";
import robotPiala from "../assets/Robots/robot-piala.webp";
import robotSapa from "../assets/Robots/robot-sapa.webp";
import robotSenang from "../assets/Robots/robot-senang.webp";
import { AVATARS } from "../lib/avatars";
import { FREE_LIMITS, QUOTA_LABEL, resetDateLabel } from "../lib/quota";
import type { QuotaKind } from "../lib/quota";

// Semua pop-up CegahScam lewat sini supaya tampilannya seragam
// dengan kartu "Sedang menganalisis" (LoadingOverlay).

export const POPUP_ROBOT = {
  gembok: robotGembok,
  jempol: robotJempol,
  kaget: robotKaget,
  mikir: robotMikir,
  piala: robotPiala,
  sapa: robotSapa,
  senang: robotSenang,
};

type PopupOptions = {
  robot: string;
  title: string;
  text: string;
  confirmText?: string;
  cancelText?: string;
  danger?: boolean;
  footerHtml?: string;
  closeButton?: boolean;
  autoCloseMs?: number;
};

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

let popupCount = 0;

export async function showPopup({
  robot,
  title,
  text,
  confirmText = "Oke",
  cancelText,
  danger = false,
  footerHtml,
  closeButton = false,
  autoCloseMs,
}: PopupOptions): Promise<boolean> {
  popupCount += 1;
  const titleId = `cs-pop-title-${popupCount}`;
  const textId = `cs-pop-text-${popupCount}`;

  const result = await Swal.fire({
    html: `
      <div class="cs-pop-art${danger ? " is-danger" : ""}" aria-hidden="true">
        <img src="${robot}" alt="" draggable="false" />
      </div>
      <h2 id="${titleId}" class="cs-pop-title">${escapeHtml(title)}</h2>
      <p id="${textId}" class="cs-pop-text">${escapeHtml(text)}</p>
    `,
    footer: footerHtml,
    showCancelButton: Boolean(cancelText),
    confirmButtonText: confirmText,
    cancelButtonText: cancelText,
    focusCancel: Boolean(cancelText),
    reverseButtons: true,
    buttonsStyling: false,
    showCloseButton: closeButton,
    closeButtonAriaLabel: "Tutup",
    timer: autoCloseMs,
    timerProgressBar: Boolean(autoCloseMs),
    customClass: {
      container: "cs-pop-backdrop",
      popup: "cs-pop",
      htmlContainer: "cs-pop-body",
      actions: "cs-pop-actions",
      confirmButton: `cs-pop-confirm${danger ? " is-danger" : ""}`,
      cancelButton: "cs-pop-cancel",
      footer: "cs-pop-footer",
      closeButton: "cs-pop-close",
      timerProgressBar: "cs-pop-timer",
    },
    didOpen: (popup) => {
      popup.setAttribute("aria-labelledby", titleId);
      popup.setAttribute("aria-describedby", textId);
    },
  });

  return result.isConfirmed;
}

export function confirmPopup(
  options: Omit<PopupOptions, "cancelText"> & { cancelText?: string },
) {
  return showPopup({ cancelText: "Batal", ...options });
}

export function showFileError(text: string) {
  return showPopup({
    robot: robotKaget,
    title: "File belum bisa dipakai",
    text,
    confirmText: "Pilih file lain",
  });
}

export function showPdfCreated() {
  return showPopup({
    robot: robotJempol,
    title: "File PDF berhasil dibuat",
    text: "Di jendela cetak, pilih \"Simpan sebagai PDF\" supaya file tersimpan di perangkatmu.",
    confirmText: "Oke, mengerti",
  });
}

// Dipanggil saat kuota gratis bulan ini habis.
export async function showQuotaPopup(kind: QuotaKind): Promise<boolean> {
  return showPopup({
    robot: robotPiala,
    title: "Kuota gratis bulan ini telah habis",
    text: `Kamu sudah memakai ${FREE_LIMITS[kind]} dari ${FREE_LIMITS[kind]} ${QUOTA_LABEL[kind]} pada paket Waspada. Kuota diperbarui pada ${resetDateLabel()}, atau tambah sekarang melalui paket Siaga maupun Perisai.`,
    confirmText: "Lihat paket",
    cancelText: "Nanti saja",
  });
}

const SHORTCUTS = [
  {
    to: "/analysis",
    label: "Cek pesan",
    icon: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
  },
  {
    to: "/emergency",
    label: "Darurat",
    icon: '<path d="M12 3.5 21 19.5H3L12 3.5Z"/><path d="M12 10v4"/><path d="M12 17h.01"/>',
  },
  {
    to: "/history",
    label: "Riwayat",
    icon: '<path d="M3.5 12a8.5 8.5 0 1 0 2.5-6"/><path d="M3.5 4v4h4"/><path d="M12 7.5V12l3 2"/>',
  },
];

// Sambutan setelah masuk. Jalan pintas hanya muncul kalau pengguna tidak
// sedang diarahkan balik ke halaman tertentu.
export const NAVIGATE_EVENT = "cegahscam:navigate";

type HeroOptions = {
  robot: string;
  title: string;
  highlight?: string;
  text: string;
  confirmText?: string;
  shortcuts?: boolean;
  footerHtml?: string;
  autoCloseMs?: number;
};

function goTo(path: string) {
  Swal.close();
  // Halaman yang memanggil pop-up ini bisa sudah tidak aktif; App yang memindahkan halaman.
  window.dispatchEvent(new CustomEvent(NAVIGATE_EVENT, { detail: path }));
}

// Pop-up "momen" (masuk, daftar, keluar): pita ilustrasi di atas, satu aksi utama.
export async function showHeroPopup({
  robot,
  title,
  highlight,
  text,
  confirmText,
  shortcuts = false,
  footerHtml,
  autoCloseMs,
}: HeroOptions): Promise<boolean> {
  popupCount += 1;
  const titleId = `cs-pop-title-${popupCount}`;
  const textId = `cs-pop-text-${popupCount}`;
  const shortcutHtml = shortcuts
    ? `<div class="cs-pop-shortcuts">${SHORTCUTS.map(
        (item) => `
          <button type="button" class="cs-pop-shortcut" data-to="${item.to}">
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${item.icon}</svg>
            <span>${item.label}</span>
          </button>`,
      ).join("")}</div>`
    : "";

  const result = await Swal.fire({
    html: `
      <div class="cs-hero-band" aria-hidden="true">
        <img src="${robot}" alt="" draggable="false" class="cs-hero-robot" />
      </div>
      <div class="cs-hero-content">
        <h2 id="${titleId}" class="cs-pop-title">${escapeHtml(title)}${
          highlight ? ` <span class="cs-pop-name">${escapeHtml(highlight)}</span>` : ""
        }</h2>
        <p id="${textId}" class="cs-pop-text">${escapeHtml(text)}</p>
        ${shortcutHtml}
      </div>
    `,
    footer: footerHtml,
    showConfirmButton: Boolean(confirmText),
    confirmButtonText: confirmText,
    showCloseButton: true,
    closeButtonAriaLabel: "Tutup",
    buttonsStyling: false,
    timer: autoCloseMs,
    timerProgressBar: Boolean(autoCloseMs),
    customClass: {
      container: "cs-pop-backdrop",
      popup: "cs-pop cs-pop-hero",
      htmlContainer: "cs-pop-body",
      actions: "cs-hero-actions",
      confirmButton: "cs-pop-confirm",
      footer: "cs-pop-footer",
      closeButton: "cs-pop-close",
      timerProgressBar: "cs-pop-timer",
    },
    didOpen: (popup) => {
      popup.setAttribute("aria-labelledby", titleId);
      popup.setAttribute("aria-describedby", textId);
      // Fokus ke kartu, bukan ke tombol pertama, supaya tidak terlihat sudah terpilih.
      popup.focus();
      if (autoCloseMs) {
        popup.addEventListener("mouseenter", Swal.stopTimer);
        popup.addEventListener("mouseleave", Swal.resumeTimer);
      }
      popup.querySelectorAll<HTMLElement>("[data-to]").forEach((element) => {
        element.addEventListener("click", (event) => {
          event.preventDefault();
          goTo(element.dataset.to ?? "/");
        });
      });
    },
  });

  return result.isConfirmed;
}

export function showWelcomePopup(name: string, withShortcuts = true) {
  void showHeroPopup({
    robot: robotSapa,
    title: "Selamat datang kembali,",
    highlight: `${name}!`,
    text: withShortcuts
      ? "Mau mulai dari mana hari ini?"
      : "Kamu akan dilanjutkan ke halaman yang tadi dibuka.",
    shortcuts: withShortcuts,
    confirmText: withShortcuts ? undefined : "Lanjutkan",
    autoCloseMs: withShortcuts ? 7000 : 3000,
  });
}

export function showRegisteredPopup(name: string) {
  void showHeroPopup({
    robot: robotSenang,
    title: "Akun berhasil dibuat.",
    highlight: `Halo, ${name}!`,
    text: "Akunmu sudah aktif dengan paket Waspada. Mau mulai dari mana?",
    shortcuts: true,
  });
}

type LogoutAccount = {
  name: string;
  photo: string | null;
  avatar: string;
};

function avatarHtml({ photo, avatar }: LogoutAccount) {
  if (photo) {
    return `<span class="cs-pop-avatar bg-[#DCE9FF]"><img src="${photo}" alt="" class="h-full w-full object-cover" /></span>`;
  }
  const option = AVATARS.find((item) => item.id === avatar) ?? AVATARS[0];
  return `<span class="cs-pop-avatar ${option.bg}"><img src="${option.src}" alt="" class="absolute max-w-none -translate-x-1/2 ${option.img}" /></span>`;
}

// Keluar itu aman, jadi tombolnya netral (bukan merah). Setelah keluar ada pamit singkat.
export async function confirmLogout(account: LogoutAccount): Promise<boolean> {
  popupCount += 1;
  const titleId = `cs-pop-title-${popupCount}`;
  const textId = `cs-pop-text-${popupCount}`;

  const result = await Swal.fire({
    html: `
      <div class="cs-pop-art cs-pop-art-avatar" aria-hidden="true">
        ${avatarHtml(account)}
      </div>
      <h2 id="${titleId}" class="cs-pop-title">Keluar dari akun <span class="cs-pop-name">${escapeHtml(account.name)}</span>?</h2>
      <p id="${textId}" class="cs-pop-text">Riwayatmu tetap aman. Isian form yang belum dikirim akan dihapus dari perangkat ini.</p>
    `,
    showCancelButton: true,
    confirmButtonText: "Ya, keluar",
    cancelButtonText: "Batal",
    focusCancel: true,
    reverseButtons: true,
    buttonsStyling: false,
    customClass: {
      container: "cs-pop-backdrop",
      popup: "cs-pop",
      htmlContainer: "cs-pop-body",
      actions: "cs-pop-actions",
      confirmButton: "cs-pop-confirm",
      cancelButton: "cs-pop-cancel",
    },
    didOpen: (popup) => {
      popup.setAttribute("aria-labelledby", titleId);
      popup.setAttribute("aria-describedby", textId);
    },
  });

  return result.isConfirmed;
}

export function showGoodbye(name: string) {
  return showHeroPopup({
    robot: robotSapa,
    title: "Sampai jumpa lagi,",
    highlight: `${name}!`,
    text: "Kamu telah keluar dari akun. Tetap waspada terhadap pesan dan nomor yang mencurigakan.",
    autoCloseMs: 3000,
  });
}
