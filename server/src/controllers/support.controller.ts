import type { Request, Response } from "express";

const clean = (value: string | undefined) => {
  const text = value?.trim();
  return text ? text : null;
};

// Kontak customer service CegahScam. Isinya dari env supaya tim bisa
// mengganti tanpa mengubah kode. Field yang kosong dikirim sebagai null.
export const getSupportContact = (_req: Request, res: Response) => {
  return res.status(200).json({
    name: "Customer Service CegahScam",
    phone: clean(process.env.SUPPORT_PHONE),
    whatsapp: clean(process.env.SUPPORT_WHATSAPP),
    email: clean(process.env.SUPPORT_EMAIL),
    instagram: clean(process.env.SUPPORT_INSTAGRAM),
    twitter: null,
  });
};
