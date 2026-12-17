export const CONTACT = {
  email: "abebe.hunde@gmail.com",
  phone: "503-449-4362",
  phoneE164: "15034494362",
  phoneDisplay: "+1 (503) 449-4362",
  whatsappUrl: "https://wa.me/15034494362",
} as const;

export function buildWhatsAppShareUrl(text: string) {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
