import React from 'react';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-900 flex flex-col font-sans text-white">
      <header className="w-full bg-slate-800 p-4 shadow-md text-center">
        <h1 className="text-3xl font-black text-white tracking-wider">
          Merhaba — Bilgi Yarışı
        </h1>
      </header>
      <main className="flex-1 flex flex-col">
        {children}
      </main>
    </div>
  );
}