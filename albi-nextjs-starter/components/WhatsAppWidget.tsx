'use client'
import Link from "next/link";

export function WhatsAppWidget({ phone, message }: { phone: string, message?: string }) {
  const url = `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message || '')}`;
  return (
    <Link
      href={url}
      target="_blank"
      className="fixed bottom-4 right-4 rounded-full p-3 shadow-lg border bg-white hover:scale-105 transition"
      aria-label="Escríbeme por WhatsApp"
    >
      {/* Simple WhatsApp icon */}
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M20.52 3.48A11.8 11.8 0 0 0 12.04 0C5.42 0 .06 5.36.06 11.98c0 2.11.55 4.13 1.6 5.94L0 24l6.25-1.64a11.9 11.9 0 0 0 5.79 1.47h.01c6.63 0 12-5.36 12-11.98a11.9 11.9 0 0 0-3.53-8.37Z"/>
        <path d="M17.47 14.2c-.27.77-1.58 1.46-2.2 1.56-.59.09-1.33.13-2.15-.14-.49-.16-1.13-.36-2.02-.78-3.55-1.73-5.85-5.84-6.03-6.11-.17-.27-1.44-1.92-1.44-3.67 0-1.74.92-2.6 1.25-2.95.33-.35.73-.44.98-.44.25 0 .49 0 .7.01.22.01.52-.08.81.62.27.67.92 2.29 1 2.46.08.17.13.37.02.6-.11.23-.17.37-.34.57-.18.22-.36.49-.52.66-.17.17-.35.36-.15.7.2.35.88 1.45 1.88 2.35 1.3 1.16 2.39 1.52 2.74 1.68.35.17.55.15.76-.09.22-.24.88-1.03 1.12-1.38.24-.35.5-.29.83-.17.33.12 2.1.99 2.46 1.17.36.17.6.26.68.41.09.15.09.86-.18 1.64Z"/>
      </svg>
    </Link>
  )
}
