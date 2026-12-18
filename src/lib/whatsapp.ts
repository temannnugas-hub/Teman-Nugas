export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6281234567890";

export function buildWhatsAppUrl(message: string, customPhone?: string): string {
  const cleanPhone = (customPhone || WHATSAPP_NUMBER).replace(/[^0-9]/g, "");
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${cleanPhone}?text=${encoded}`;
}

export function getConsultWhatsAppUrl(topic?: string): string {
  const base = topic
    ? `Halo Admin Teman Nugas! Saya ingin konsultasi mengenai layanan *${topic}*. Bisa dibantu info estimasi biaya dan pengerjaannya?`
    : `Halo Admin Teman Nugas! Saya ingin konsultasi & tanya-tanya mengenai layanan joki/digital partner. Mohon infonya ya.`;
  return buildWhatsAppUrl(base);
}

export function getOrderPackageWhatsAppUrl(params: {
  category: string;
  packageName: string;
  price: string;
}): string {
  const msg = [
    `Halo Admin Teman Nugas! Saya mau order layanan:`,
    `- Kategori: *${params.category}*`,
    `- Paket: *${params.packageName}*`,
    `- Estimasi Harga: *${params.price}*`,
    ``,
    `Detail kebutuhan / deadline saya:`,
    `(Silakan isi deskripsi singkat & deadline di sini)`,
    ``,
    `Mohon konfirmasi untuk detail brief & pembayaran DP via WA ya!`,
  ].join("\n");
  return buildWhatsAppUrl(msg);
}

export function getPaymentConfirmWhatsAppUrl(params: {
  orderCode: string;
  customerName: string;
  paymentType: "DP" | "Pelunasan";
  amount: string;
}): string {
  const msg = [
    `Halo Admin Teman Nugas! Saya ingin konfirmasi pembayaran *${params.paymentType}*:`,
    `- Kode Order: *${params.orderCode}*`,
    `- Nama: *${params.customerName}*`,
    `- Nominal: *${params.amount}*`,
    ``,
    `Berikut saya lampirkan bukti transfer/QRIS-nya ya Admin.`,
  ].join("\n");
  return buildWhatsAppUrl(msg);
}

export function getRevisionWhatsAppUrl(params: {
  orderCode: string;
  projectTitle: string;
}): string {
  const msg = [
    `Halo Admin Teman Nugas! Saya ingin mengajukan *Revisi / Diskusi Progres* untuk order:`,
    `- Kode Order: *${params.orderCode}*`,
    `- Project: *${params.projectTitle}*`,
    ``,
    `Poin revisi / pertanyaan saya:`,
    `(Tulis poin revisi di sini)`,
  ].join("\n");
  return buildWhatsAppUrl(msg);
}
