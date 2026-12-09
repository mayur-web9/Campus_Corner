import { ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  maxWidth?: string;
  footer?: ReactNode;
}

export default function Modal({ open, onClose, title, children, maxWidth = 'max-w-md', footer }: ModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className={`bg-white rounded-2xl sm:rounded-3xl w-full ${maxWidth} shadow-2xl max-h-[88vh] sm:max-h-[90vh] overflow-y-auto`}
            onClick={e => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={title}
          >
            {title && (
              <div className="flex items-center justify-between px-4 sm:px-6 pt-4 sm:pt-6 pb-3 sm:pb-4 border-b border-gray-100/80">
                <h2 className="text-base sm:text-lg font-bold text-slate-900">{title}</h2>
                <button onClick={onClose} aria-label="Close dialog" className="btn-icon p-1.5 sm:p-2">
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}
            <div className={title ? 'px-4 sm:px-6 py-4 sm:py-6' : 'p-4 sm:p-6'}>{children}</div>
            {footer && <div className="px-4 sm:px-6 pb-4 sm:pb-6 pt-1 sm:pt-0 flex flex-col-reverse sm:flex-row gap-2 sm:gap-3">{footer}</div>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
