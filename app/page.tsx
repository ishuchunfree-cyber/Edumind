import React from 'react';
import { Upload, BookOpen, MessageSquare, Users, Sparkles } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white p-6 flex flex-col">
        <div className="flex items-center space-x-2 mb-10 text-blue-400">
          <Sparkles size={28} />
          <h1 className="text-2xl font-bold">Edumind AI</h1>
        </div>
        <nav className="flex-1 space-y-4">
          <div className="flex items-center space-x-3 bg-blue-600/20 text-blue-400 p-3 rounded-xl cursor-pointer">
            <BookOpen size={20} />
            <span className="font-medium">Dars Rejalari</span>
          </div>
          <div className="flex items-center space-x-3 text-slate-400 hover:text-white p-3 cursor-pointer transition">
            <MessageSquare size={20} />
            <span>AI Yordamchi</span>
          </div>
          <div className="flex items-center space-x-3 text-slate-400 hover:text-white p-3 cursor-pointer transition">
            <Users size={20} />
            <span>O'quvchilar</span>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10">
        <header className="mb-12">
          <h2 className="text-3xl font-bold text-slate-800">Xush kelibsiz, Muhammad Ibrohim!</h2>
          <p className="text-slate-500 mt-2">Bugun qaysi mavzu bo'yicha dars o'tamiz?</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Upload Section */}
          <section className="bg-white border-2 border-dashed border-slate-200 rounded-3xl p-12 flex flex-col items-center justify-center text-center hover:border-blue-400 transition-colors group">
            <div className="bg-blue-50 p-6 rounded-full mb-6 text-blue-600 group-hover:scale-110 transition-transform">
              <Upload size={48} />
            </div>
            <h3 className="text-xl font-bold mb-3 text-slate-800">Materialni yuklang</h3>
            <p className="text-slate-400 mb-8 max-w-xs text-sm">
              PDF, rasm yoki matnli faylni yuklang. AI sizga mukammal dars rejasi tuzib beradi.
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-2xl font-bold transition shadow-lg active:scale-95">
              Faylni tanlash
            </button>
          </section>

          {/* Quick Stats / Recent Plans */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h4 className="font-bold text-slate-700 mb-4 text-lg">Oxirgi tuzilgan rejalari</h4>
              <div className="space-y-3">
                <div className="p-4 bg-slate-50 rounded-xl flex items-center justify-between border border-slate-100">
                  <span className="font-medium text-slate-700">Informatika: AI asoslari</span>
                  <span className="text-xs text-slate-400">Kecha</span>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl flex items-center justify-between border border-slate-100">
                  <span className="font-medium text-slate-700">Ingliz tili: Grammatika</span>
                  <span className="text-xs text-slate-400">2 kun oldin</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
