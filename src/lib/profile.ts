// Data diri pengguna disimpan di perangkat per username.
// TODO: ganti dengan endpoint profil saat backend sudah siap.

export type UserProfile = {
  nama: string;
  email: string;
  telepon: string;
  status: string;
  alamat: string;
  kodePos: string;
  kota: string;
  provinsi: string;
};

export const EMPTY_PROFILE: UserProfile = {
  nama: "",
  email: "",
  telepon: "",
  status: "",
  alamat: "",
  kodePos: "",
  kota: "",
  provinsi: "",
};

export const STATUS_OPTIONS = [
  "Pelajar",
  "Mahasiswa",
  "Bekerja",
  "Wirausaha",
  "Ibu rumah tangga",
  "Tidak bekerja",
  "Lainnya",
];

// Wajib diisi sebelum membuat PDF laporan darurat.
export const REPORT_REQUIRED_FIELDS: { key: keyof UserProfile; label: string }[] = [
  { key: "nama", label: "Nama lengkap" },
  { key: "telepon", label: "Nomor telepon" },
  { key: "alamat", label: "Alamat" },
  { key: "kodePos", label: "Kode pos" },
  { key: "kota", label: "Kota" },
  { key: "provinsi", label: "Provinsi" },
];

export const PROFILE_EVENT = "cegahscam:profile-change";

// Nama sapaan: nama depan dari profil, atau username tanpa domain email.
export function greetingName(username: string | null): string {
  const first = readProfile(username).nama.trim().split(/\s+/)[0];
  if (first) return first;
  return (username ?? "Pengguna").split("@")[0] || "Pengguna";
}

function profileKey(username: string) {
  return `cegahscam:profile:${username.trim().toLowerCase()}`;
}

export function readProfile(username: string | null): UserProfile {
  if (!username) return { ...EMPTY_PROFILE };
  try {
    const raw = window.localStorage.getItem(profileKey(username));
    if (!raw) return { ...EMPTY_PROFILE };
    return { ...EMPTY_PROFILE, ...(JSON.parse(raw) as Partial<UserProfile>) };
  } catch {
    return { ...EMPTY_PROFILE };
  }
}

export function writeProfile(username: string, profile: UserProfile): void {
  try {
    window.localStorage.setItem(profileKey(username), JSON.stringify(profile));
    window.dispatchEvent(new Event(PROFILE_EVENT));
  } catch {
    return;
  }
}

export function clearProfile(username: string): void {
  try {
    window.localStorage.removeItem(profileKey(username));
  } catch {
    return;
  }
}

export function missingReportFields(profile: UserProfile): string[] {
  return REPORT_REQUIRED_FIELDS.filter(({ key }) => !profile[key].trim()).map(
    ({ label }) => label,
  );
}
