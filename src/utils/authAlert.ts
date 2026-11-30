import { POPUP_ROBOT, showHeroPopup } from "./popup";

export const showLoginAlert = (): Promise<boolean> =>
  showHeroPopup({
    robot: POPUP_ROBOT.gembok,
    title: "Masuk untuk melanjutkan",
    text: "Analisis dan laporan darurat tersedia untuk pengguna terdaftar, dan hasilnya tersimpan otomatis di Riwayat.",
    confirmText: "Masuk",
    footerHtml: `<span>Belum punya akun? <a href="/register" data-to="/register">Daftar gratis</a></span>`,
  });
