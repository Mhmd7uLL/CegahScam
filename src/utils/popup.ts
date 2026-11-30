import Swal from "sweetalert2";
import robotGembok from "../assets/Robots/robot-gembok.webp";
import robotJempol from "../assets/Robots/robot-jempol.webp";
import robotKaget from "../assets/Robots/robot-kaget.webp";
import robotMikir from "../assets/Robots/robot-mikir.webp";
import robotPiala from "../assets/Robots/robot-piala.webp";
import robotSapa from "../assets/Robots/robot-sapa.webp";
import robotSenang from "../assets/Robots/robot-senang.webp";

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

// Dipanggil saat jatah gratis habis. Pemicunya menunggu data kuota dari backend.
export async function showQuotaPopup(): Promise<boolean> {
  return showPopup({
    robot: robotPiala,
    title: "Jatah gratismu sudah habis",
    text: "Kamu sudah memakai semua jatah laporan gratis. Lanjutkan dengan paket Premium supaya bisa membuat laporan lagi.",
    confirmText: "Lihat paket Premium",
    cancelText: "Nanti saja",
  });
}
