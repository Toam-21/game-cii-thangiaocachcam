'use client';

import { motion, AnimatePresence } from 'framer-motion';

interface ResetConfirmModalProps {
  isOpen: boolean;
  wordSetName: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ResetConfirmModal({
  isOpen,
  wordSetName,
  onConfirm,
  onCancel,
}: ResetConfirmModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onCancel}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-gradient-to-br from-purple-900 to-blue-900 rounded-2xl p-8 max-w-md w-full shadow-2xl border-2 border-white/20"
          >
            <h2 className="text-2xl font-bold text-white text-center mb-4">
              Xác nhận Reset
            </h2>
            <p className="text-white/80 text-center mb-6">
              Bạn có chắc chắn muốn reset bộ từ khóa{' '}
              <span className="font-bold text-yellow-400">{wordSetName}</span>?
            </p>
            <div className="flex gap-4">
              <button
                onClick={onCancel}
                className="flex-1 px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white font-semibold rounded-xl transition-all duration-300"
              >
                Hủy
              </button>
              <button
                onClick={onConfirm}
                className="flex-1 px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl transition-all duration-300"
              >
                Xác nhận
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
