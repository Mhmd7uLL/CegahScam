// Pratinjau gambar bukti untuk PDF laporan darurat.
// Hanya disimpan di memori tab ini (hilang saat halaman dimuat ulang) dan
// sengaja tidak masuk localStorage/riwayat, sesuai janji "gambar bukti tidak disimpan".

const MAX_SIDE = 1400;
const QUALITY = 0.82;

let current: { name: string; dataUrl: string } | null = null;

export function setEvidencePreview(name: string, dataUrl: string | null) {
  current = dataUrl ? { name, dataUrl } : null;
}

export function getEvidencePreview(name?: string): string | null {
  if (!current || !name || current.name !== name) return null;
  return current.dataUrl;
}

// Kecilkan gambar di browser supaya PDF tidak berat. Null bila gagal dibaca.
export async function buildEvidencePreview(file: File): Promise<string | null> {
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    return canvas.toDataURL("image/jpeg", QUALITY);
  } catch {
    return null;
  }
}
