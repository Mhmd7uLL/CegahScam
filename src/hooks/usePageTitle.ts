import { useEffect } from "react";

// Ganti judul tab selama halaman dibuka, lalu kembalikan saat pindah halaman.
export default function usePageTitle(title: string) {
  useEffect(() => {
    const previous = document.title;
    document.title = title;
    return () => {
      document.title = previous;
    };
  }, [title]);
}
