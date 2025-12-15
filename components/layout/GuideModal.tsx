'use client';

import { motion, AnimatePresence } from 'framer-motion';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function GuideModal({ isOpen, onClose }: GuideModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col border-2 border-white/20">
              {/* Header */}
              <div className="p-6 border-b border-white/20 flex items-center justify-between">
                <h2 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-3 text-center">
                  <span>📖</span>
                  <span>TRÒ CHƠI THẦN GIAO CÁCH CẢM</span>
                </h2>
                <button
                  onClick={onClose}
                  className="text-white/70 hover:text-white text-2xl font-bold w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/10 transition-all flex-shrink-0"
                >
                  ×
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-6 text-white">
                <div className="space-y-6">
                  {/* Section: Cách chơi */}
                  <section className="bg-white/5 p-5 rounded-xl border border-white/10">
                    <h3 className="text-2xl font-bold mb-4 text-yellow-400 flex items-center gap-2">
                      <span>🎮</span>
                      <span>Cách chơi</span>
                    </h3>
                    <div className="space-y-4 text-lg leading-relaxed">
                      <div>
                        <strong className="text-yellow-300 block mb-2">📋 Luật chơi:</strong>
                        <ul className="list-disc list-inside ml-4 space-y-2 text-white/90">
                          <li>Mỗi đội cử 4 thành viên tham gia (2 thành viên diễn tả và 2 thành viên đoán). Các thành viên tham gia diễn tả chỉ được dùng cử chỉ, hành động và lời nói không trùng từ khóa. Nếu phạm quy, sẽ không được tính điểm.</li>
                          <li>Đại diện mỗi đội sẽ bốc thăm để quyết định thứ tự chơi và gói từ khóa tương ứng với đội của mình.</li>
                          <li>Các đội có thể lựa chọn bỏ qua nếu gặp từ khóa khó.</li>
                          <li>Các đội có tối đa 1 phút 30 giây để diễn tả 10 từ khóa. Trường hợp các đội có cùng số lượng từ khóa đúng, đội nào có thời gian vượt qua thử thách ngắn hơn đội đó sẽ giành chiến thắng.</li>
                        </ul>
                      </div>
                    </div>
                  </section>

                  {/* Section: Vòng chơi */}
                  <section className="bg-white/5 p-5 rounded-xl border border-white/10">
                    <h3 className="text-2xl font-bold mb-4 text-yellow-400 flex items-center gap-2">
                      <span>🔄</span>
                      <span>Vòng chơi</span>
                    </h3>
                    <div className="space-y-4 text-lg">
                      <div className="p-4 bg-blue-500/10 rounded-lg border border-blue-400/30">
                        <strong className="text-blue-400 text-xl block mb-2">Vòng 1 - Từ khóa</strong>
                        <p className="text-white/90 leading-relaxed">Đoán các từ khóa đơn giản. Sau khi có ít nhất 3 đội chơi, có thể kết thúc vòng 1.</p>
                      </div>
                      <div className="p-4 bg-green-500/10 rounded-lg border border-green-400/30">
                        <strong className="text-green-400 text-xl block mb-2">Vòng 2 - Thành ngữ</strong>
                        <p className="text-white/90 leading-relaxed">Top 3 đội vòng 1 sẽ chơi vòng 2 với các thành ngữ, tục ngữ khó hơn.</p>
                      </div>
                    </div>
                  </section>

                  {/* Section: Giải thưởng */}
                  <section className="bg-white/5 p-5 rounded-xl border border-white/10">
                    <h3 className="text-2xl font-bold mb-4 text-yellow-400 flex items-center gap-2">
                      <span>🏆</span>
                      <span>Giải thưởng</span>
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 rounded-lg border border-yellow-400/30 hover:from-yellow-500/30 hover:to-yellow-600/30 transition-all">
                        <span className="text-4xl flex-shrink-0">🥇</span>
                        <div className="flex-1">
                          <p className="text-lg font-bold text-white mb-1">Giải nhất</p>
                          <p className="text-2xl font-bold text-yellow-400">1,500,000 VNĐ</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-gray-400/20 to-gray-500/20 rounded-lg border border-gray-400/30 hover:from-gray-400/30 hover:to-gray-500/30 transition-all">
                        <span className="text-4xl flex-shrink-0">🥈</span>
                        <div className="flex-1">
                          <p className="text-lg font-bold text-white mb-1">Giải nhì</p>
                          <p className="text-2xl font-bold text-gray-300">1,000,000 VNĐ</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-orange-500/20 to-orange-600/20 rounded-lg border border-orange-400/30 hover:from-orange-500/30 hover:to-orange-600/30 transition-all">
                        <span className="text-4xl flex-shrink-0">🥉</span>
                        <div className="flex-1">
                          <p className="text-lg font-bold text-white mb-1">Giải ba</p>
                          <p className="text-2xl font-bold text-orange-400">500,000 VNĐ</p>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* Section: Mẹo chơi */}
                  <section className="bg-white/5 p-5 rounded-xl border border-white/10">
                    <h3 className="text-2xl font-bold mb-4 text-yellow-400 flex items-center gap-2">
                      <span>💡</span>
                      <span>Mẹo chơi</span>
                    </h3>
                    <ul className="list-disc list-inside space-y-2 text-lg text-white/90 leading-relaxed">
                      <li>Giao tiếp tốt với đội để đoán nhanh và chính xác</li>
                      <li>Bỏ qua từ khó để tiết kiệm thời gian cho các từ dễ hơn</li>
                      <li>Quản lý thời gian hợp lý - 90 giây trôi qua rất nhanh!</li>
                      <li>Luyện tập trước với đội để tăng sự phối hợp</li>
                    </ul>
                  </section>
                </div>
              </div>

              {/* Footer */}
              <div className="p-6 border-t border-white/20 flex justify-center">
                <button
                  onClick={onClose}
                  className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all duration-300 hover:scale-105 shadow-lg"
                >
                  Đã hiểu
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

