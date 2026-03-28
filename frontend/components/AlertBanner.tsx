import React from 'react';

interface AlertBannerProps {
  message: string;
  type?: 'info' | 'warning' | 'error' | 'success';
}

export default function AlertBanner({ message, type = 'info' }: AlertBannerProps) {
  let bgColor = 'bg-secondary-container';
  let textColor = 'text-on-secondary-container';
  let icon = 'info';

  if (type === 'warning') {
    bgColor = 'bg-tertiary-fixed';
    textColor = 'text-on-tertiary-fixed-variant';
    icon = 'warning';
  } else if (type === 'error') {
    bgColor = 'bg-error-container';
    textColor = 'text-on-error-container';
    icon = 'error';
  } else if (type === 'success') {
    bgColor = 'bg-primary-container';
    textColor = 'text-on-primary-container';
    icon = 'check_circle';
  }

  return (
    <div className={`${bgColor} ${textColor} px-4 py-3 rounded-xl flex items-center gap-3 w-full shadow-sm`}>
      <span className="material-symbols-outlined">{icon}</span>
      <p className="text-sm font-medium flex-grow">{message}</p>
    </div>
  );
}
