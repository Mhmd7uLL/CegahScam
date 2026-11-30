import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { canUse, clearRevision, isRevision, recordUse } from "../lib/quota";
import type { QuotaKind } from "../lib/quota";
import { showQuotaPopup } from "../utils/popup";
import { addHistory } from "../lib/history";
import type { NewHistoryEntry } from "../lib/history";

// Cek kuota sebelum memakai fitur; setelah berhasil, catat pemakaian dan simpan ke Riwayat.
// `revisionOf`: nama form; kalau sedang memperbaiki laporan, kuota tidak dipakai lagi.
export default function useQuotaGate(kind: QuotaKind, revisionOf?: string) {
  const { username } = useAuth();
  const navigate = useNavigate();

  async function ensureQuota() {
    if (revisionOf && isRevision(revisionOf)) return true;
    if (canUse(kind, username)) return true;
    if (await showQuotaPopup(kind)) navigate("/premium");
    return false;
  }

  function recordQuota(entry?: NewHistoryEntry) {
    if (revisionOf && isRevision(revisionOf)) clearRevision(revisionOf);
    else recordUse(kind, username);
    if (entry) addHistory(username, entry);
  }

  return { ensureQuota, recordQuota };
}
