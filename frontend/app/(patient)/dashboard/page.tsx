'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';

export default function DashboardPage() {
  return (
    <>
      <Navbar title="MedPulse" />
      <main className="pt-24 px-6 max-w-5xl mx-auto space-y-10">
        {/* Hero Health Status Summary */}
        <section className="relative overflow-hidden rounded-xl p-8 bg-surface-container-low">
          <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-semibold mb-4">
                <span className="material-symbols-outlined text-sm">auto_awesome</span>
                AI HEALTH INSIGHT
              </span>
              <h2 className="font-headline font-bold text-3xl md:text-4xl text-on-surface tracking-tight mb-4">
                You're making great progress, Sarah.
              </h2>
              <p className="text-on-surface-variant text-lg leading-relaxed mb-6">
                Your vitals have stabilized significantly over the last 48 hours. Heart rate variability is up 12% from last week.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="px-4 py-2 bg-surface-container-lowest rounded-lg border-l-4 border-primary">
                  <p className="text-[10px] uppercase tracking-wider text-on-surface-variant font-bold">Status</p>
                  <p className="font-headline font-bold text-primary">Stable & Improving</p>
                </div>
                <div className="px-4 py-2 bg-surface-container-lowest rounded-lg border-l-4 border-primary">
                  <p className="text-[10px] uppercase tracking-wider text-on-surface-variant font-bold">Adherence</p>
                  <p className="font-headline font-bold text-primary">94% (Last 30d)</p>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -right-20 -top-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-7 space-y-6">
            <div className="flex items-center justify-between px-2">
              <h3 className="font-headline font-bold text-xl">Today's Medications</h3>
              <Link href="/medications" className="text-primary font-semibold text-sm hover:underline">View Schedule</Link>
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
                    <span className="material-symbols-outlined filled-icon">done_all</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center justify-between px-2">
              <h3 className="font-headline font-bold text-xl">Recent Check-ins</h3>
              <button className="text-primary font-semibold text-sm hover:underline">History</button>
            </div>
            <div className="bg-surface-container-low rounded-xl p-1 overflow-hidden">
              <div className="p-4 bg-surface-container-lowest rounded-lg mb-1 last:mb-0">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-error-container text-on-error-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined">warning</span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Today, 9:30 AM</p>
                    <p className="text-on-surface font-medium italic">"Feeling dizzy after morning dose. Pulse feels slightly faster than usual."</p>
                    <div className="mt-3 flex items-center gap-2">
                      <span className="text-[10px] px-2 py-0.5 rounded bg-error-container text-error font-bold">NOTED BY CARE TEAM</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-surface-container-lowest rounded-lg mb-1 last:mb-0">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined">mood</span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Yesterday, 8:00 PM</p>
                    <p className="text-on-surface font-medium italic">"Feeling much better this evening. No dizziness after evening dose."</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-t border-[#c2c6d4]/15 shadow-[0_-12px_40px_rgba(25,28,33,0.06)] rounded-t-[1.5rem]">
        <Link href="/dashboard" className="flex flex-col items-center justify-center text-[#005EB8] dark:text-blue-300 bg-[#cbe6ff] dark:bg-blue-900/40 rounded-xl px-4 py-1 active:transform active:scale-90 duration-200">
          <span className="material-symbols-outlined filled-icon">home</span>
          <span className="font-['Inter'] font-medium text-[11px] uppercase tracking-wider mt-1">Home</span>
        </Link>
        <Link href="/checkin" className="flex flex-col items-center justify-center text-[#424752] dark:text-slate-500 px-4 py-1 hover:text-[#005EB8] dark:hover:text-blue-300 active:transform active:scale-90 duration-200">
          <span className="material-symbols-outlined">mic</span>
          <span className="font-['Inter'] font-medium text-[11px] uppercase tracking-wider mt-1">Check-in</span>
        </Link>
        <Link href="/insights" className="flex flex-col items-center justify-center text-[#424752] dark:text-slate-500 px-4 py-1 hover:text-[#005EB8] dark:hover:text-blue-300 active:transform active:scale-90 duration-200">
          <span className="material-symbols-outlined">trending_up</span>
          <span className="font-['Inter'] font-medium text-[11px] uppercase tracking-wider mt-1">Trends</span>
        </Link>
      </nav>

      <Link href="/checkin" className="fixed right-6 bottom-28 w-14 h-14 signature-gradient rounded-full flex items-center justify-center text-white shadow-xl hover:shadow-2xl active:scale-90 transition-all z-40">
        <span className="material-symbols-outlined text-3xl">add</span>
      </Link>
    </>
  );
}
