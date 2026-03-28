import React from 'react';

interface InsightCardProps {
  title: string;
  description: string;
  score?: number;
  icon?: string;
  trend?: 'up' | 'down' | 'stable';
}

export default function InsightCard({ title, description, score, icon = 'insights', trend }: InsightCardProps) {
  return (
    <div className="bg-surface-container-low rounded-[2rem] p-6 bento-hover shadow-ambient flex flex-col justify-between h-full group relative overflow-hidden">
      <div className="flex items-center gap-3 mb-6 relative z-10 w-full justify-between">
        <span className="material-symbols-outlined text-3xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
          {icon}
        </span>
        {trend && (
          <span className={`material-symbols-outlined ${trend === 'up' ? 'text-tertiary' : trend === 'down' ? 'text-error' : 'text-on-surface-variant'}`}>
            {trend === 'up' ? 'trending_up' : trend === 'down' ? 'trending_down' : 'trending_flat'}
          </span>
        )}
      </div>

      <div className="z-10 relative">
        <h3 className="font-headline font-bold text-2xl text-on-surface mb-2">{title}</h3>
        {score !== undefined && (
          <div className="flex items-end gap-2 my-2">
            <span className="text-4xl font-black text-on-surface">{score}</span>
            <span className="text-on-surface-variant text-sm pb-1 font-medium">/10</span>
          </div>
        )}
        <p className="text-on-surface-variant leading-relaxed text-sm">
          {description}
        </p>
      </div>
      
      {/* Decorative gradient blob */}
      <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-primary blur-3xl rounded-full opacity-10 group-hover:opacity-20 transition-opacity"></div>
    </div>
  );
}
