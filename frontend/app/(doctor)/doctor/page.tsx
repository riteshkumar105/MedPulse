'use client';

import React from 'react';
import Link from 'next/link';

export default function DoctorPortalPage() {
  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-[#f9f9ff] dark:bg-slate-950 flex justify-between items-center px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-[#005EB8] dark:text-blue-400 text-2xl">pulse_alert</span>
          <h1 className="font-headline font-black text-xl tracking-tighter text-[#005EB8] dark:text-blue-400">MedPulse</h1>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 rounded-full hover:bg-[#e1e2ea] transition-colors relative">
            <span className="material-symbols-outlined text-[#424752] dark:text-slate-400">notifications</span>
            <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full"></span>
          </button>
          <div className="w-8 h-8 rounded-full overflow-hidden bg-surface-container-high border-2 border-primary-container">
            <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZDp4bVdFUJdzvPftcjENZFR_dh3f6_Jas46s-aWFLEzMyjt1pjOErZByBSZKejGU1vtDDTNd4LTQ1JiiJf9uEybkBheomSpxO88KGIV4cBDmmBEAsiggQLfZ7RHOzCsd0u_lOQg4ePi4v0e725cUjLec8hR9QuSINq8X9qYNLgvEL4JxzFQjWDGVOZmMAEhkWMQ4OO7inNVOf_RO-jQwr-tIwZuCPKPFtEAhDCABhz6o9N8tQgQQS5RVZIYUciEAITPwjseLhRhGC" alt="Doctor Portrait" />
          </div>
        </div>
      </header>
      
      <main className="pt-24 pb-32 px-6 max-w-7xl mx-auto">
        {/* Dashboard Stats */}
        <section className="mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <h2 className="font-headline text-3xl font-extrabold tracking-tight text-on-background mb-2">Patient Monitoring</h2>
              <p className="text-on-surface-variant font-medium">Monitoring 24 patients across 3 wards</p>
            </div>
            <div className="flex items-center gap-3 overflow-x-auto pb-2 md:pb-0">
              <button className="bg-primary-container text-on-primary px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 whitespace-nowrap shadow-lg shadow-primary/20">
                <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
                High Risk
              </button>
              <button className="bg-surface-container-highest text-on-surface-variant px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 whitespace-nowrap hover:bg-surface-container-high transition-colors">
                <span className="material-symbols-outlined text-sm">history</span>
                Recent Check-ins
              </button>
              <button className="bg-surface-container-low text-on-surface-variant border border-outline-variant/15 p-2.5 rounded-xl hover:bg-surface-container-high transition-colors">
                <span className="material-symbols-outlined">filter_list</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <div className="md:col-span-2 bg-surface-container-lowest p-6 rounded-xl border-l-4 border-error flex justify-between items-center">
              <div>
                <p className="text-xs uppercase tracking-widest font-bold text-on-surface-variant mb-1">Critical Alerts</p>
                <h3 className="text-4xl font-black font-headline text-error">03</h3>
                <p className="text-sm text-on-surface-variant mt-2 font-medium">Requiring immediate review</p>
              </div>
              <div className="p-4 bg-error-container rounded-full">
                <span className="material-symbols-outlined text-on-error-container text-3xl">emergency</span>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-xl border-l-4 border-primary flex flex-col justify-between">
              <p className="text-xs uppercase tracking-widest font-bold text-on-surface-variant">Active Monitoring</p>
              <h3 className="text-4xl font-black font-headline text-primary">18</h3>
              <p className="text-sm text-on-surface-variant mt-2 font-medium">Stable baseline</p>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-xl border-l-4 border-tertiary flex flex-col justify-between">
              <p className="text-xs uppercase tracking-widest font-bold text-on-surface-variant">Observations</p>
              <h3 className="text-4xl font-black font-headline text-tertiary">05</h3>
              <p className="text-sm text-on-surface-variant mt-2 font-medium">Review pending</p>
            </div>
          </div>
        </section>

        {/* Patient List Grid */}
        <section>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Patient Card 1 - High Risk */}
            <div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0_12px_40px_rgba(25,28,33,0.04)] relative overflow-hidden group hover:scale-[1.01] transition-transform duration-300">
              <div className="absolute top-0 right-0 p-4">
                <div className="bg-error-container text-on-error-container px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-error rounded-full animate-pulse"></span> High Risk
                </div>
              </div>
              <div className="flex items-start gap-5 mb-6">
                <div className="w-16 h-16 rounded-xl bg-surface-container overflow-hidden">
                  <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLIhStaFlGo5HBfJ29y0-DxTXA7DsZ0bdbJ_uN8a9z6Oo5enhCR6pOxb2n1xQThDrfVoAHQxZS9qRDuolvh81BqugP11Pk-AuaTSMo8jsAMqIH7u9A8AmLVukMSNZsyzEw5zTUxk1T1Dh6BoYj79CYomlqmz_ROiIYvgFk5C2XfZHMZx5uUv1KYRvHPwKgco5r_KTxM5HbBt5Ziu1BF-ydTvYliVOpY_-gNp9zc08t0QWUl2_2aHZLDZUNoygTflVs1ei-x2QI3r4W" alt="Patient Eleanor" />
                </div>
                <div>
                  <h4 className="font-headline text-xl font-bold text-on-surface">Eleanor Vance</h4>
                  <p className="text-on-surface-variant text-sm font-medium">78 Years • Ward B, Bed 12</p>
                </div>
              </div>
              <div className="bg-surface-container-low p-4 rounded-xl mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-primary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">AI Insight Summary</span>
                </div>
                <p className="text-sm text-on-surface leading-relaxed">Arrhythmia detected during deep sleep phase. 14% increase in resting heart rate over 24h. Recommend urgent ECG review.</p>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex gap-4">
                  <div className="text-center">
                    <p className="text-[10px] uppercase font-bold text-on-surface-variant">BPM</p>
                    <p className="text-lg font-black text-error">98</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] uppercase font-bold text-on-surface-variant">SpO2</p>
                    <p className="text-lg font-black text-on-surface">94%</p>
                  </div>
                </div>
                <button className="bg-primary text-on-primary px-4 py-2 rounded-lg text-sm font-bold shadow-md shadow-primary/10">Full Vitals</button>
              </div>
            </div>

            {/* Patient Card 2 - Amber/Medium Risk */}
            <div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0_12px_40px_rgba(25,28,33,0.04)] relative overflow-hidden group hover:scale-[1.01] transition-transform duration-300">
              <div className="absolute top-0 right-0 p-4">
                <div className="bg-tertiary-fixed text-on-tertiary-fixed-variant px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-tertiary rounded-full"></span> At Risk
                </div>
              </div>
              <div className="flex items-start gap-5 mb-6">
                <div className="w-16 h-16 rounded-xl bg-surface-container overflow-hidden">
                  <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBg10tbg9F0W9xawQlhK8n3YaXhIZHnrFq8HWjT9viy-wpxfZC5DuW6hz7F232yobHiVPKavqVHJ7u9viRlOaRP9LfKgktv89IgjSuYXilR2zWnZ-9dgpYyi_R8hLkaBALzgLMinbXLK0XImkBBQ9FRUcwLBop_TzFdb6jECJ9W6dfHzBQhNoveUjzk3YZimAlHmL0YaG6M3xbPfM9DqqALV6OaBLye6E0iARxHVJqtqDQW5ApKD5_IItfF_fEPAF_2AuDtp-tgkVD" alt="Patient Arthur" />
                </div>
                <div>
                  <h4 className="font-headline text-xl font-bold text-on-surface">Arthur Miller</h4>
                  <p className="text-on-surface-variant text-sm font-medium">62 Years • Ward A, Bed 04</p>
                </div>
              </div>
              <div className="bg-surface-container-low p-4 rounded-xl mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-primary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">AI Insight Summary</span>
                </div>
                <p className="text-sm text-on-surface leading-relaxed">Fluctuating glucose levels post-medication. Patterns suggest mild insulin resistance adjustment needed in morning dosage.</p>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex gap-4">
                  <div className="text-center">
                    <p className="text-[10px] uppercase font-bold text-on-surface-variant">BPM</p>
                    <p className="text-lg font-black text-on-surface">72</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] uppercase font-bold text-on-surface-variant">GLU</p>
                    <p className="text-lg font-black text-tertiary">142</p>
                  </div>
                </div>
                <button className="bg-primary text-on-primary px-4 py-2 rounded-lg text-sm font-bold">Full Vitals</button>
              </div>
            </div>

            {/* Patient Card 3 - Stable */}
            <div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0_12px_40px_rgba(25,28,33,0.04)] relative overflow-hidden group hover:scale-[1.01] transition-transform duration-300">
              <div className="absolute top-0 right-0 p-4">
                <div className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-primary-container rounded-full"></span> Stable
                </div>
              </div>
              <div className="flex items-start gap-5 mb-6">
                <div className="w-16 h-16 rounded-xl bg-surface-container overflow-hidden">
                  <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgFHMi_TU5TEaAbPfPCAafwSE5kNZt__JJlYnEvGcKIu5eGpXyAkvxiaZw9VgA7XkUoX0v_fTsiL9zQzqhdtLcZ_53pK_dqc93olLA4e2QOd-e3TMqvXiwG4pcAOJKlfMgeCi4RBOxEaCjA2rD_aeuR_0GJCImRWzZhlJA5wI2YNsS6VFxwv_1cSzmxLw-Z0yCXIKPsntjWdfbds1Cri4DpYggyJ8PHAvq_WDa3pPGOgQ__trv62nJVgw-Gvy0G_BPmNKktWZTX0YG" alt="Patient Sarah" />
                </div>
                <div>
                  <h4 className="font-headline text-xl font-bold text-on-surface">Sarah Chen</h4>
                  <p className="text-on-surface-variant text-sm font-medium">34 Years • Outpatient</p>
                </div>
              </div>
              <div className="bg-surface-container-low p-4 rounded-xl mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-primary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">AI Insight Summary</span>
                </div>
                <p className="text-sm text-on-surface leading-relaxed">Vital signs remain within normal physiological ranges. Recovery trajectory is positive. Physical activity increasing as planned.</p>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex gap-4">
                  <div className="text-center">
                    <p className="text-[10px] uppercase font-bold text-on-surface-variant">BPM</p>
                    <p className="text-lg font-black text-on-surface">68</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] uppercase font-bold text-on-surface-variant">Steps</p>
                    <p className="text-lg font-black text-on-primary-fixed-variant">8.4k</p>
                  </div>
                </div>
                <button className="bg-primary text-on-primary px-4 py-2 rounded-lg text-sm font-bold">Full Vitals</button>
              </div>
            </div>

            {/* Patient Card 4 - High Risk */}
            <div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0_12px_40px_rgba(25,28,33,0.04)] relative overflow-hidden group hover:scale-[1.01] transition-transform duration-300">
              <div className="absolute top-0 right-0 p-4">
                <div className="bg-error-container text-on-error-container px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-error rounded-full animate-pulse"></span> High Risk
                </div>
              </div>
              <div className="flex items-start gap-5 mb-6">
                <div className="w-16 h-16 rounded-xl bg-surface-container overflow-hidden">
                  <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCi6fouS0OwsT6zpR8sMt9kG9bfmTbVXJCpYDRVkpa5j9ienHEUSjAo-A3swOPCIdjq-mSHaIQbkdBLDcsPJpTfq1RyawlxRxKFmpKMrmihDf-gMSRYwUTP-mlhAc1YTsDLX-Y5sGqw4LAO0lIJaDaWWe9ORZXPk8DlMpuyGf9-9aZ_B-UE3Y_soxMGqbrsiZOmktnFEshmAyOM4upIB-yPAYLNHIYpOJov4eYUEikUU_e9ooQZt-dZ8AO-mGHfBNx7IicB_wM6xK-n" alt="Patient Gregory" />
                </div>
                <div>
                  <h4 className="font-headline text-xl font-bold text-on-surface">Gregory House</h4>
                  <p className="text-on-surface-variant text-sm font-medium">59 Years • Ward C, Bed 01</p>
                </div>
              </div>
              <div className="bg-surface-container-low p-4 rounded-xl mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-primary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">AI Insight Summary</span>
                </div>
                <p className="text-sm text-on-surface leading-relaxed">SpO2 levels dropped below 90% during check-in. Respiratory distress indicators visible in biometric data. Oxygen intervention needed.</p>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex gap-4">
                  <div className="text-center">
                    <p className="text-[10px] uppercase font-bold text-on-surface-variant">SpO2</p>
                    <p className="text-lg font-black text-error">89%</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] uppercase font-bold text-on-surface-variant">RESP</p>
                    <p className="text-lg font-black text-on-surface">24</p>
                  </div>
                </div>
                <button className="bg-primary text-on-primary px-4 py-2 rounded-lg text-sm font-bold shadow-md shadow-primary/10">Full Vitals</button>
              </div>
            </div>

          </div>
        </section>
      </main>

      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-t border-[#c2c6d4]/15 shadow-[0_-12px_40px_rgba(25,28,33,0.06)] rounded-t-[1.5rem]">
        <Link href="/doctor" className="flex flex-col items-center justify-center text-[#424752] dark:text-slate-500 px-4 py-1 hover:text-[#005EB8] transition-colors cursor-pointer">
          <span className="material-symbols-outlined">home</span>
          <span className="font-['Inter'] font-medium text-[11px] uppercase tracking-wider mt-1">Home</span>
        </Link>
        <Link href="/doctor/patients" className="flex flex-col items-center justify-center text-[#424752] dark:text-slate-500 px-4 py-1 hover:text-[#005EB8] transition-colors cursor-pointer">
          <span className="material-symbols-outlined">group</span>
          <span className="font-['Inter'] font-medium text-[11px] uppercase tracking-wider mt-1">Patients</span>
        </Link>
        <div className="flex flex-col items-center justify-center text-[#424752] dark:text-slate-500 px-4 py-1 hover:text-[#005EB8] transition-colors cursor-pointer">
          <span className="material-symbols-outlined">settings</span>
          <span className="font-['Inter'] font-medium text-[11px] uppercase tracking-wider mt-1">Settings</span>
        </div>
      </nav>
    </>
  );
}
