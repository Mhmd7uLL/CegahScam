import { useEffect, useState } from "react";
import type { OfficialContact } from "../components/OfficialContactsCard";
import { apiUrl } from "./api";

// Kontak customer service CegahScam, diambil dari backend (GET /api/support).
// Satu permintaan per sesi halaman; hasilnya dipakai bersama semua halaman hasil.
type SupportState = {
  contact: OfficialContact | null;
  loading: boolean;
};

let cached: OfficialContact | null | undefined;
let inflight: Promise<OfficialContact | null> | null = null;

function hasChannel(contact: OfficialContact) {
  return Boolean(
    contact.phone || contact.whatsapp || contact.email || contact.instagram,
  );
}

function fetchSupportContact(): Promise<OfficialContact | null> {
  if (!inflight) {
    inflight = fetch(apiUrl("/api/support"))
      .then((res) => (res.ok ? (res.json() as Promise<OfficialContact>) : null))
      .then((data) => (data && hasChannel(data) ? data : null))
      .catch(() => null)
      .then((data) => {
        cached = data;
        inflight = null;
        return data;
      });
  }
  return inflight;
}

export function useSupportContact(): SupportState {
  const [contact, setContact] = useState<OfficialContact | null>(
    cached ?? null,
  );
  const [loading, setLoading] = useState(cached === undefined);

  useEffect(() => {
    if (cached !== undefined) return;
    let active = true;
    void fetchSupportContact().then((data) => {
      if (!active) return;
      setContact(data);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  return { contact, loading };
}
