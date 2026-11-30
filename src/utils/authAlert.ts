import { POPUP_ROBOT, showPopup } from "./popup";

export const showLoginAlert = (): Promise<boolean> =>
  showPopup({
    robot: POPUP_ROBOT.gembok,
    title: "Masuk dulu, yuk",
    text: "Analisis dan laporan darurat khusus untuk pengguna yang sudah masuk. Semua hasilnya otomatis tersimpan di Riwayat akunmu.",
    confirmText: "Masuk sekarang",
    cancelText: "Nanti saja",
    closeButton: true,
    footerHtml: `<span>Belum punya akun? <a href="/register">Daftar gratis</a></span>`,
  });
