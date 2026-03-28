import Link from 'next/link';

export default function Home() {
  return (
    <div className="bg-surface font-body text-on-surface antialiased min-h-screen flex flex-col justify-center items-center px-6">
      <div className="text-center mb-12">
        <div className="w-24 h-24 mx-auto rounded-full signature-gradient flex items-center justify-center text-white mb-6 shadow-xl">
          <span className="material-symbols-outlined text-5xl">pulse_alert</span>
        </div>
        <h1 className="font-headline font-black text-5xl tracking-tighter text-[#005EB8] dark:text-blue-400 mb-4">MedPulse</h1>
        <p className="text-on-surface-variant text-xl max-w-sm mx-auto">The Empathetic Laboratory</p>
      </div>

      <div className="flex flex-col gap-4 w-full max-w-xs">
        <Link href="/login" className="w-full text-center py-4 bg-gradient-to-r from-primary to-primary-container text-white font-headline font-bold text-lg rounded-xl shadow-lg hover:brightness-110 active:scale-[0.98] transition-all">
          Patient Login
        </Link>
        <Link href="/doctor" className="w-full text-center py-4 bg-secondary-container text-on-secondary-container font-headline font-bold text-lg rounded-xl shadow-md hover:bg-[#b9d9f5] active:scale-[0.98] transition-all">
          Doctor Login
        </Link>
      </div>
    </div>
  );
}
