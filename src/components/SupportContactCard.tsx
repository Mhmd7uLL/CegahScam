import { useSupportContact } from "../lib/support";
import OfficialContactsCard from "./OfficialContactsCard";

export default function SupportContactCard() {
  const { contact, loading } = useSupportContact();

  return (
    <OfficialContactsCard
      title="Customer Service CegahScam"
      contacts={contact ? [contact] : []}
      emptyText={
        loading
          ? "Memuat kontak customer service…"
          : "Kontak customer service CegahScam belum tersedia."
      }
    />
  );
}
