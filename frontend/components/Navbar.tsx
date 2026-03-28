'use client';

import React from 'react';
import Link from 'next/link';

interface NavbarProps {
  title: string;
}

export default function Navbar({ title }: NavbarProps) {
  return (
    <header className="fixed top-0 z-50 w-full px-6 py-4 flex justify-between items-center bg-[#f9f9ff] dark:bg-slate-950">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full signature-gradient flex items-center justify-center text-white">
          <span className="material-symbols-outlined">pulse_alert</span>
        </div>
        <h1 className="font-headline font-black text-xl tracking-tighter text-[#005EB8] dark:text-blue-400">
          {title}
        </h1>
      </div>
      <div className="flex items-center gap-4">
        <button className="w-10 h-10 rounded-full flex items-center justify-center text-[#424752] hover:bg-[#e1e2ea] transition-colors active:scale-95 duration-150">
          <span className="material-symbols-outlined">search</span>
        </button>
        <button className="w-10 h-10 rounded-full flex items-center justify-center text-[#005EB8] hover:bg-[#e1e2ea] transition-colors active:scale-95 duration-150 relative">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full"></span>
        </button>
      </div>
    </header>
  );
}
