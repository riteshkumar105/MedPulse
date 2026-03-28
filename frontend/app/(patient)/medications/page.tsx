'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';

export default function MedicationsPage() {
  return (
    <>
      <Navbar title="MedPulse" />
      <main className="pt-24 pb-32 px-6 max-w-4xl mx-auto space-y-10">
        <section className="space-y-2">
          <h1 className="font-headline font-extrabold text-4xl tracking-tight text-on-surface">Medications</h1>
          <p className="text-on-surface-variant text-lg leading-relaxed">Manage your active prescriptions and schedules.</p>
        </section>

        <div className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <h3 className="font-headline font-bold text-xl">Today's Schedule</h3>
          </div>
          
          <div className="space-y-4">
            <div className="group flex items-center p-5 bg-surface-container-lowest rounded-xl hover:shadow-lg transition-shadow duration-300">
              <div className="w-14 h-14 rounded-xl bg-primary-fixed flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined text-3xl">medication</span>
              </div>
              <div className="ml-5 flex-grow">
                <h4 className="font-headline font-bold text-lg text-on-surface">Atorvastatin</h4>
                <p className="text-sm text-on-surface-variant">40mg • Evening, with food</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-medium">Scheduled 8PM</span>
                <button className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-outline hover:border-primary hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">check</span>
                </button>
              </div>
            </div>

            <div className="group flex items-center p-5 bg-surface-container-lowest rounded-xl hover:shadow-lg transition-shadow duration-300">
              <div className="w-14 h-14 rounded-xl bg-tertiary-fixed flex items-center justify-center text-tertiary shrink-0">
                <span className="material-symbols-outlined text-3xl">pill</span>
              </div>
              <div className="ml-5 flex-grow">
                <h4 className="font-headline font-bold text-lg text-on-surface">Amlodipine</h4>
                <p className="text-sm text-on-surface-variant">5mg • Morning, daily</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-primary text-on-primary text-xs font-medium">Taken 8:15 AM</span>
                <div className="w-10 h-10 rounded-full signature-gradient flex items-center justify-center text-white">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>done_all</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 signature-gradient rounded-xl text-white flex items-center gap-6 overflow-hidden relative">
          <div className="relative z-10 flex-grow">
            <h4 className="font-headline font-bold text-xl mb-1">Refill Soon</h4>
            <p className="text-blue-100 text-sm opacity-90">Atorvastatin supply ends in 4 days. Would you like to request a refill from Dr. Aris?</p>
            <button className="mt-4 px-6 py-2 bg-white text-primary font-bold rounded-lg text-sm hover:bg-blue-50 transition-colors">Request Refill</button>
          </div>
          <span className="material-symbols-outlined text-9xl opacity-10 absolute -right-4 -bottom-4 rotate-12">shopping_basket</span>
        </div>
      </main>

      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-t border-[#c2c6d4]/15 shadow-[0_-12px_40px_rgba(25,28,33,0.06)] rounded-t-[1.5rem]">
        <Link href="/dashboard" className="flex flex-col items-center justify-center text-[#424752] dark:text-slate-500 px-4 py-1 hover:text-[#005EB8] dark:hover:text-blue-300 transition-colors">
          <span className="material-symbols-outlined">home</span>
          <span className="font-['Inter'] font-medium text-[11px] uppercase tracking-wider mt-1">Home</span>
        </Link>
        <Link href="/checkin" className="flex flex-col items-center justify-center text-[#424752] dark:text-slate-500 px-4 py-1 hover:text-[#005EB8] dark:hover:text-blue-300 transition-colors">
          <span className="material-symbols-outlined">mic</span>
          <span className="font-['Inter'] font-medium text-[11px] uppercase tracking-wider mt-1">Check-in</span>
        </Link>
        <Link href="/insights" className="flex flex-col items-center justify-center text-[#424752] dark:text-slate-500 px-4 py-1 hover:text-[#005EB8] dark:hover:text-blue-300 transition-colors">
          <span className="material-symbols-outlined">trending_up</span>
          <span className="font-['Inter'] font-medium text-[11px] uppercase tracking-wider mt-1">Trends</span>
        </Link>
      </nav>
    </>
  );
}
