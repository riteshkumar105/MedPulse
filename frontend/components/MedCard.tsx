import React from 'react';

interface MedCardProps {
  name: string;
  details: string;
  statusText: string;
  statusType?: 'taken' | 'scheduled';
}

export default function MedCard({ name, details, statusText, statusType = 'scheduled' }: MedCardProps) {
  const isTaken = statusType === 'taken';

  return (
    <div className={`group flex items-center p-5 bg-surface-container-lowest rounded-xl hover:shadow-lg transition-shadow duration-300`}>
      <div className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 ${isTaken ? 'bg-tertiary-fixed text-tertiary' : 'bg-primary-fixed text-primary'}`}>
        <span className="material-symbols-outlined text-3xl">{isTaken ? 'pill' : 'medication'}</span>
      </div>
      <div className="ml-5 flex-grow">
        <h4 className="font-headline font-bold text-lg text-on-surface">{name}</h4>
        <p className="text-sm text-on-surface-variant">{details}</p>
      </div>
      <div className="flex items-center gap-2">
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${isTaken ? 'bg-primary text-on-primary' : 'bg-secondary-container text-on-secondary-container'}`}>
          {statusText}
        </span>
        <button className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${isTaken ? 'signature-gradient text-white' : 'border border-outline-variant text-outline hover:border-primary hover:text-primary'}`}>
          <span className="material-symbols-outlined" style={isTaken ? { fontVariationSettings: "'FILL' 1" } : {}}>{isTaken ? 'done_all' : 'check'}</span>
        </button>
      </div>
    </div>
  );
}
