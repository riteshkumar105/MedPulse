'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';

export default function SignupPage() {
  return (
    <>
      <Navbar title="MedPulse" />
      <main className="flex-grow flex flex-col items-center justify-center px-6 pt-24 pb-32 min-h-screen max-w-md mx-auto w-full">
        <section className="w-full text-center mb-8">
          <h2 className="font-headline font-extrabold text-3xl tracking-tight text-on-surface mb-2">Create Account</h2>
          <p className="text-on-surface-variant body-lg">Join MedPulse patient portal</p>
        </section>

        <div className="w-full bg-surface-container-low rounded-2xl p-8 shadow-[0_12px_40px_rgba(25,28,33,0.06)] border border-outline-variant/15 flex flex-col space-y-6">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-label font-bold text-on-surface-variant mb-2 block">Full Name</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline">person</span>
                <input 
                  type="text" 
                  className="w-full bg-surface-container-highest border-none rounded-xl py-3 pl-12 pr-4 font-body text-on-surface placeholder:text-on-surface-variant/50 focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest transition-all" 
                  placeholder="e.g. Sarah Connor"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-label font-bold text-on-surface-variant mb-2 block">Email Address</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline">mail</span>
                <input 
                  type="email" 
                  className="w-full bg-surface-container-highest border-none rounded-xl py-3 pl-12 pr-4 font-body text-on-surface placeholder:text-on-surface-variant/50 focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest transition-all" 
                  placeholder="e.g. sarah@example.com"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-label font-bold text-on-surface-variant mb-2 block">Password</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline">lock</span>
                <input 
                  type="password" 
                  className="w-full bg-surface-container-highest border-none rounded-xl py-3 pl-12 pr-4 font-body text-on-surface placeholder:text-on-surface-variant/50 focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest transition-all" 
                  placeholder="••••••••"
                />
              </div>
            </div>
          </div>

          <button className="w-full py-4 bg-gradient-to-r from-primary to-primary-container text-white font-headline font-bold text-lg rounded-xl shadow-lg hover:brightness-110 active:scale-[0.98] transition-all">
            Sign Up
          </button>
        </div>

        <p className="mt-8 text-sm text-on-surface-variant">
          Already have an account? <Link href="/login" className="text-primary font-bold hover:underline">Log in</Link>
        </p>
      </main>
    </>
  );
}
