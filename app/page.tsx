'use client'; // Bu qatorni unutmang, chunki tugmalar bosilishi kerak

import React, { useState } from 'react';
import { Upload, BookOpen, MessageSquare, Users, Sparkles, Loader2 } from 'lucide-react';

export default function Dashboard() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [topic, setTopic] = useState('');

  const generatePlan = async () => {
    if (!topic) return alert('Iltimos, mavzuni yozing!');
    setLoading(true);
    
    try {
      const response = await fetch('/api/generate-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: topic }),
      });
      const data = await response.json();
      setResult(data.result.text);
    } catch (error) {
      console.error('Xatolik:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex text-slate-900">
      {/* Sidebar - O'zgarmas qoladi */}
      <aside className="w-64 bg-slate-900 text-white p-6 flex flex-col fixed h-full">
        <div className="flex items-center space-x-2 mb-10 text-blue-400">
          <Sparkles size={28} />
          <h1 className="text-2xl font-bold">Edumind AI</h1>
        </div>
        <nav className="flex-1 space-y-4">
          <div className="flex items-center space-x-3 bg-blue-600/20 text-blue-400 p-3 rounded-xl cursor-pointer">
            <BookOpen size={20} />
            <span className="font-medium">Dars Rejalari</span>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-10">
        <header className="mb-12">
          <h2 className="text-3xl font-bold">Xush kelibsiz, Muhammad Ibrohim!</h2>
          <p className="text-slate-500 mt-2">Bugun qanday dars rejasini tuzamiz?</p>
        </header>

        <div className="grid grid-cols-1 gap-8">
          <section className="bg-white border-2 border-slate-200 rounded-3xl p-8 shadow-sm">
            <h3 className="text-xl font-bold mb-4">Mavzu yoki materialni kiriting</h3>
            <textarea 
              className="w-full h-32 p-4 border rounded-2xl mb-4 focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Masalan: 7-sinf uchun Informatika, AI asoslari mavzusi..."
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
            <button 
              onClick={generatePlan}
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-2xl font-bold transition flex items-center justify-center space-x-2"
            >
              {loading ? <Loader2 className="animate-spin" /> : <Sparkles size={20} />}
              <span>{loading ? 'AI o\'ylamoqda...' : 'Dars rejasini tuzish'}</span>
            </button>
          </section>

          {/* AI Javobi shu yerda chiqadi */}
          {result && (
            <div className="bg-white p-8 rounded-3xl border border-blue-100 shadow-xl animate-in fade-in slide-in-from-bottom-4">
              <h4 className="text-xl font-bold mb-4 text-blue-600 flex items-center">
                <Sparkles className="mr-2" /> Claude AI tomonidan tayyorlandi:
              </h4>
              <pre className="whitespace-pre-wrap font-sans text-slate-700 leading-relaxed">
                {result}
              </pre>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
