'use client';

import { motion, AnimatePresence } from 'framer-motion';

interface ResetAllDataModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ResetAllDataModal({
  isOpen,
  onConfirm,
  onCancel,
}: ResetAllDataModalProps) {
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
            className="bg-gradient-to-br from-red-900 to-orange-900 rounded-2xl p-8 max-w-md w-full shadow-2xl border-2 border-red-400/30"
          >
            <div className="text-center mb-6">
              <div className="text-6xl mb-4">⚠️</div>
              <h2 className="text-3xl font-bold text-white mb-2">
                Xác nhận Reset
              </h2>
              <p className="text-white/80 text-lg">
                Bạn có chắc chắn muốn xóa TẤT CẢ dữ liệu?
              </p>
            </div>

            <div className="bg-red-500/20 backdrop-blur-md rounded-xl p-4 mb-6 border-2 border-red-400/30">
              <p className="text-white font-semibold mb-2">⚠️ Hành động này sẽ xóa:</p>
              <ul className="text-white/90 text-sm space-y-1 list-disc list-inside">
                <li>Tất cả lịch sử chơi</li>
                <li>Tất cả trạng thái bộ từ khóa</li>
                <li>Game đang chơi (nếu có)</li>
                <li>Tất cả dữ liệu đã lưu</li>
              </ul>
              <p className="text-yellow-300 font-bold mt-3 text-sm">
                ⚠️ Hành động này KHÔNG THỂ hoàn tác!
              </p>
            </div>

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
                Xác nhận Xóa
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

