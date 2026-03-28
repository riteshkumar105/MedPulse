'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';

export default function InsightsPage() {
  return (
    <>
      <Navbar title="MedPulse" />
      <main className="pt-24 pb-32 px-6 max-w-4xl mx-auto space-y-10">
        {/* Header Section */}
        <section className="space-y-2">
          <h1 className="font-headline font-extrabold text-4xl tracking-tight text-on-surface">Health Insight</h1>
          <p className="text-on-surface-variant text-lg leading-relaxed">AI analysis of your latest check-in and active prescriptions.</p>
        </section>

        {/* Bento Grid Analysis */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Risk Level Card */}
          <div className="md:col-span-8 bg-tertiary-fixed rounded-xl p-8 flex flex-col justify-between overflow-hidden relative">
            <div className="relative z-10">
              <span className="font-label uppercase tracking-widest text-[11px] text-tertiary font-bold">Analysis Status</span>
              <h2 className="font-headline font-bold text-3xl text-on-tertiary-fixed mt-2">Medium Risk Detected</h2>
              <p className="text-tertiary mt-2 max-w-md">Our AI cross-referenced your symptoms with current medication pharmacokinetics.</p>
            </div>
            <div className="mt-8 flex items-end justify-between relative z-10">
              <div className="space-y-4 w-full max-w-xs">
                <div className="flex justify-between items-end">
                  <span className="text-on-tertiary-fixed font-semibold">Confidence</span>
                  <span className="text-on-tertiary-fixed font-bold text-xl">85%</span>
                </div>
                <div className="w-full h-3 bg-white/30 rounded-full overflow-hidden">
                  <div className="h-full bg-tertiary rounded-full w-[85%]"></div>
                </div>
              </div>
            </div>
            <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-tertiary/10 rounded-full blur-3xl"></div>
          </div>

          {/* Interaction Card */}
          <div className="md:col-span-4 bg-surface-container-lowest rounded-xl p-6 shadow-[0_12px_40px_rgba(25,28,33,0.06)] flex flex-col">
            <div className="w-12 h-12 rounded-lg bg-error-container flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-error">warning</span>
            </div>
            <h3 className="font-headline font-bold text-xl text-on-surface leading-tight">Drug Interaction Possible</h3>
            <p className="text-on-surface-variant mt-3 text-sm leading-relaxed">Correlation found between reported fatigue and <span className="font-bold text-on-surface">Lisinopril</span> intake schedule.</p>
            <div className="mt-auto pt-6">
              <div className="h-[2px] w-full bg-outline-variant/15 mb-4"></div>
              <span className="text-xs text-on-surface-variant">Reference ID: AI-772-XP</span>
            </div>
          </div>

          {/* Symptoms Chip Cloud */}
          <div className="md:col-span-12 bg-surface-container-low rounded-xl p-6">
            <h4 className="font-label font-bold text-xs uppercase tracking-widest text-on-surface-variant mb-6">Extracted Symptoms</h4>
            <div className="flex flex-wrap gap-3">
              <div className="bg-surface-container-lowest px-5 py-3 rounded-full flex items-center gap-3 shadow-sm">
                <span className="material-symbols-outlined text-primary text-xl">skull</span>
                <span className="font-medium">Headache</span>
                <span className="text-xs bg-primary-fixed px-2 py-0.5 rounded text-on-primary-fixed-variant">Acute</span>
              </div>
              <div className="bg-surface-container-lowest px-5 py-3 rounded-full flex items-center gap-3 shadow-sm">
                <span className="material-symbols-outlined text-primary text-xl">bedtime</span>
                <span className="font-medium">Fatigue</span>
                <span className="text-xs bg-secondary-container px-2 py-0.5 rounded text-on-secondary-container">Mild</span>
              </div>
              <div className="bg-surface-container-lowest px-5 py-3 rounded-full flex items-center gap-3 shadow-sm">
                <span className="material-symbols-outlined text-primary text-xl">water_drop</span>
                <span className="font-medium">Dry Mouth</span>
                <span className="text-xs bg-secondary-container px-2 py-0.5 rounded text-on-secondary-container">Persistent</span>
              </div>
            </div>
          </div>

          {/* Action Section */}
          <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-4">
            <button className="signature-gradient text-on-primary font-headline font-bold py-5 rounded-xl flex items-center justify-center gap-3 hover:opacity-90 transition-opacity active:scale-[0.98] duration-200">
              <span className="material-symbols-outlined">medical_services</span>
              Contact Doctor
            </button>
            <button className="bg-secondary-container text-on-secondary-container font-headline font-bold py-5 rounded-xl flex items-center justify-center gap-3 hover:bg-[#b9d9f5] transition-colors active:scale-[0.98] duration-200">
              <span className="material-symbols-outlined">bar_chart</span>
              Log to Trends
            </button>
          </div>
        </div>

        {/* Detail Visualization */}
        <section className="bg-surface-container-lowest rounded-xl p-8 shadow-[0_12px_40px_rgba(25,28,33,0.06)] overflow-hidden relative">
          <div className="flex justify-between items-start mb-10">
            <div className="space-y-1">
              <h3 className="font-headline font-bold text-2xl">Symptom Timeline Correlation</h3>
              <p className="text-on-surface-variant">Visualization of reports against medication dosage.</p>
            </div>
            <div className="flex items-center gap-2 bg-surface-container px-3 py-1.5 rounded-lg">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              <span className="text-xs font-bold text-on-surface-variant uppercase">Dosage</span>
            </div>
          </div>
          
          <div className="h-48 w-full flex items-end gap-2 px-2">
            <div className="flex-1 bg-surface-container-low h-[40%] rounded-t-lg relative group">
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-on-surface text-surface text-[10px] px-2 py-1 rounded">Mon</div>
            </div>
            <div className="flex-1 bg-surface-container-low h-[55%] rounded-t-lg"></div>
            <div className="flex-1 bg-surface-container-low h-[45%] rounded-t-lg"></div>
            <div className="flex-1 bg-primary-container h-[90%] rounded-t-lg"></div>
            <div className="flex-1 bg-surface-container-low h-[60%] rounded-t-lg"></div>
            <div className="flex-1 bg-surface-container-low h-[50%] rounded-t-lg"></div>
            <div className="flex-1 bg-surface-container-low h-[30%] rounded-t-lg"></div>
          </div>

          <div className="mt-12 flex gap-6 items-center p-6 bg-surface-container-low rounded-xl">
            <img className="w-16 h-16 rounded-full object-cover grayscale" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQ4olLHulQ1y2KXglNAxq97zvYpCLV4WcKPGAfEOi5LaUWgiP_koOt0vEdETntaJ_ovAgfOUZJEzgLv_kZ1rbo_rqomvb2QFOwPn6vmUGYQWDeLW4uXu1MzBHbUJQIrVacj662ryHCtu30Q3SKWo8TLkYr3pwKELFWjAk0ale0MjX8glbzpwhvXKPIDdsBsU2ZDYS-jVyxd-AuGlrEx_ZVN8KwGMMFK1XVOfCnXBj4Dj1_UbqIBIwnWK3_fCRJqY7xPUazKxlnOGbt" alt="Doctor Portrait" />
            <div>
              <p className="text-on-surface italic leading-relaxed">"These symptoms are typical when adjusting to Lisinopril. We should monitor hydration levels closely."</p>
              <p className="text-xs font-bold text-primary mt-2 uppercase tracking-widest">— Dr. Sarah Chen, Cardiology</p>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-white/70 backdrop-blur-xl shadow-[0_-12px_40px_rgba(25,28,33,0.06)] border-t border-[#c2c6d4]/15">
        <Link href="/dashboard" className="flex flex-col items-center justify-center text-[#424752] px-4 py-1 hover:text-[#005EB8] transition-colors">
          <span className="material-symbols-outlined">home</span>
          <span className="font-['Inter'] font-medium text-[11px] uppercase tracking-wider mt-1">Home</span>
        </Link>
        <Link href="/checkin" className="flex flex-col items-center justify-center text-[#424752] px-4 py-1 hover:text-[#005EB8] transition-colors">
          <span className="material-symbols-outlined">mic</span>
          <span className="font-['Inter'] font-medium text-[11px] uppercase tracking-wider mt-1">Check-in</span>
        </Link>
        <Link href="/insights" className="flex flex-col items-center justify-center text-[#005EB8] bg-[#cbe6ff] rounded-xl px-4 py-1 transform scale-90 duration-200">
          <span className="material-symbols-outlined">trending_up</span>
          <span className="font-['Inter'] font-medium text-[11px] uppercase tracking-wider mt-1">Trends</span>
        </Link>
      </nav>
    </>
  );
}
