'use client';

import * as React from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';

const DURATION_MS = 5000;

function isHolidaySeason(date: Date): boolean {
  const month = date.getMonth(); // 0 = Enero, 11 = Diciembre
  const day = date.getDate();
  return (month === 11 && day >= 14) || (month === 0 && day <= 7);
}

function getSeasonKey(date: Date): string {
  const year = date.getMonth() === 11 ? date.getFullYear() : date.getFullYear() - 1;
  return `quiroagenda_holiday_greeting_${year}_seen`;
}

export function HolidayGreetingPopup() {
  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    const now = new Date();
    if (!isHolidaySeason(now)) return;

    const storageKey = getSeasonKey(now);
    try {
      if (sessionStorage.getItem(storageKey)) return;
      sessionStorage.setItem(storageKey, '1');
    } catch {
      // Ignorar si sessionStorage no está disponible
    }

    setIsVisible(true);

    const timer = window.setTimeout(() => {
      setIsVisible(false);
    }, DURATION_MS);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          onClick={() => setIsVisible(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="holiday-greeting-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-3xl bg-gradient-to-br from-[#064e3b] via-[#065f46] to-[#022c22] text-white shadow-2xl border border-amber-300/35"
          >
            {/* Brillo decorativo */}
            <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-amber-400/15 blur-2xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-emerald-300/10 blur-2xl pointer-events-none" />

            {/* Botón cerrar */}
            <button
              type="button"
              onClick={() => setIsVisible(false)}
              aria-label="Cerrar felicitación"
              className="absolute top-3.5 right-3.5 z-10 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative p-6 sm:p-7 text-center flex flex-col items-center">
              <div className="relative mb-4">
                <div className="p-1 rounded-full bg-gradient-to-tr from-amber-300 via-yellow-200 to-amber-500 shadow-lg">
                  <Image
                    src="/logo-quiro.jpg"
                    alt="Pako García Quiromasajes"
                    width={72}
                    height={72}
                    className="rounded-full object-cover"
                  />
                </div>
                <span className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-amber-400 text-emerald-950 flex items-center justify-center shadow-md text-sm">
                  🎄
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-300/30 text-amber-200 text-[11px] font-bold uppercase tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                Felices Fiestas
              </span>

              <h2
                id="holiday-greeting-title"
                className="text-2xl sm:text-[26px] font-bold tracking-tight text-white leading-snug"
              >
                ¡Feliz Navidad y Próspero Año Nuevo!
              </h2>

              <p className="mt-3 text-sm sm:text-[15px] text-emerald-100/90 leading-relaxed">
                Gracias por confiar tu bienestar en nuestras manos. Te deseamos unas fiestas llenas de salud, calma y descanso.
              </p>

              <p className="mt-3 text-xs font-semibold text-amber-200/95">
                — Pako García Quiromasajes —
              </p>
            </div>

            {/* Barra de progreso de 5 segundos */}
            <div className="h-1 w-full bg-white/15">
              <motion.div
                initial={{ width: '100%' }}
                animate={{ width: '0%' }}
                transition={{ duration: DURATION_MS / 1000, ease: 'linear' }}
                className="h-full bg-gradient-to-r from-amber-300 to-yellow-200"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
