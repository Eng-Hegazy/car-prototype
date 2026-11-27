import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCheck, Mic, MoreVertical, Paperclip, Search, Send, TrendingUp } from 'lucide-react';
import { useRebh } from '../context/RebhContext';

const QUICK_REPLIES = [
  '🚗 العربيات الجاهزة للبيع',
  '💰 فلوسي فين النهارده؟',
  '📈 مكسب الشهر ده',
  '📋 اللي عليّا للموردين',
  '⚡ أسرع العربيات مبيعاً',
];

export const TelegramBotModal: React.FC = () => {
  const { telegramOpen, setTelegramOpen, telegramMessages, sendTelegramQuery } = useRebh();
  const [input, setInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (telegramOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [telegramMessages, telegramOpen]);

  if (!telegramOpen) return null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendTelegramQuery(input);
    setInput('');
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
      onClick={() => setTelegramOpen(false)}
    >
      <div
        className="w-full max-w-[390px] h-[720px] max-h-[90vh] bg-white rounded-[32px] shadow-2xl overflow-hidden flex flex-col border-4 border-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Telegram Blue Header */}
        <div className="bg-[#2B6CB0] text-white px-4 py-3 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setTelegramOpen(false)}
              className="p-1 hover:bg-white/10 rounded-full cursor-pointer"
              aria-label="إغلاق"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#15803D] to-[#1E6CEB] flex items-center justify-center border border-white/30 font-extrabold text-xs">
              <div className="flex flex-col items-center leading-none">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-300" />
                <span>ربح</span>
              </div>
            </div>
            <div>
              <div className="font-bold text-sm">بوت ربح | REBH</div>
              <div className="text-[11px] text-sky-200">online</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Search className="w-4 h-4 text-white/80" />
            <MoreVertical className="w-4 h-4 text-white/80" />
          </div>
        </div>

        {/* Chat Messages Area */}
        <div className="flex-1 telegram-bg p-4 pt-5 overflow-y-auto space-y-3">
          {telegramMessages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 shadow-xs text-sm ${
                  msg.sender === 'user'
                    ? 'bg-[#EFFDDE] text-slate-900 rounded-tl-sm'
                    : 'bg-white text-slate-900 rounded-tr-sm'
                }`}
              >
                {msg.title && <div className="font-extrabold text-slate-900 mb-1">{msg.title}</div>}
                {msg.body && <p className="text-slate-700 leading-relaxed">{msg.body}</p>}
                {msg.bullets && msg.bullets.length > 0 && (
                  <ul className="space-y-1 text-slate-800 text-xs sm:text-sm mt-1">
                    {msg.bullets.map((b, i) => (
                      <li key={i} className="leading-relaxed">
                        • {b}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="flex items-center justify-end gap-1 mt-1.5 text-[10px] text-slate-400">
                  <span>{msg.time}</span>
                  <CheckCheck className="w-3.5 h-3.5 text-sky-500" />
                </div>
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        {/* Message Input Bar */}
        <form
          onSubmit={handleSend}
          className="bg-white border-t border-slate-200 px-3 py-2 flex items-center gap-2 shrink-0"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="اكتب رسالة..."
            className="flex-1 bg-slate-100 rounded-full px-4 py-2 text-sm focus:outline-none"
          />
          {input.trim() ? (
            <button
              type="submit"
              className="p-2 rounded-full bg-[#2B6CB0] text-white cursor-pointer"
              aria-label="إرسال"
            >
              <Send className="w-4 h-4" />
            </button>
          ) : (
            <div className="flex items-center gap-2 text-slate-400">
              <Paperclip className="w-5 h-5" />
              <Mic className="w-5 h-5" />
            </div>
          )}
        </form>

        {/* Quick Reply Keyboard (Matching Page 1) */}
        <div className="bg-[#F0F2F5] p-2.5 grid grid-cols-2 gap-2 shrink-0">
          {QUICK_REPLIES.slice(0, 4).map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => sendTelegramQuery(q)}
              className="bg-[#E1E4E8] hover:bg-slate-300 text-slate-800 font-bold text-xs py-2.5 px-2 rounded-xl transition-colors cursor-pointer truncate"
            >
              {q}
            </button>
          ))}
          <button
            type="button"
            onClick={() => sendTelegramQuery(QUICK_REPLIES[4])}
            className="col-span-2 bg-[#E1E4E8] hover:bg-slate-300 text-slate-800 font-bold text-xs py-2.5 px-2 rounded-xl transition-colors cursor-pointer"
          >
            {QUICK_REPLIES[4]}
          </button>
        </div>
      </div>
    </div>
  );
};
