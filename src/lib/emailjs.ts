/**
 * EmailJS configuration. Override via .env; the fallbacks keep the
 * existing integration working out of the box.
 */
export const EMAILJS = {
  SERVICE_ID: import.meta.env.VITE_EMAILJS_SERVICE_ID ?? "service_pduqtlm",
  TEMPLATE_ID: import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? "template_ev0voqk",
  PUBLIC_KEY: import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? "FNbnGPRrZRz26KrIr",
} as const;
