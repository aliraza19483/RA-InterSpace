"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import EnquiryForm from "./EnquiryForm";

interface EstimateModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultPackage?: string;
}

export default function EstimateModal({
  isOpen,
  onClose,
  defaultPackage,
}: EstimateModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const subtitle = defaultPackage
    ? `Request a free estimate for ${defaultPackage}.`
    : "Tell us about your home and we'll call you back with a free estimate.";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-obsidian/80 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative my-auto w-full max-w-[560px]"
            initial={{ scale: 0.94, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 12, opacity: 0 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              aria-label="Close Estimate Modal"
              className="absolute top-5 right-5 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-obsidian/60 text-alabaster/80 transition hover:border-gold hover:text-gold cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <EnquiryForm title="Get Your Free Estimate" subtitle={subtitle} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
