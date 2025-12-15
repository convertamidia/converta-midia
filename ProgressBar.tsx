import React from 'react';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep, totalSteps }) => {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="w-full bg-gray-200 h-2.5 mb-6 rounded-full overflow-hidden">
      <div 
        className="bg-brand-cyan h-2.5 rounded-full transition-all duration-500 ease-out" 
        style={{ width: `${progress}%` }}
      ></div>
      <div className="text-xs text-center mt-1 text-gray-500">
        Passo {currentStep} de {totalSteps}
      </div>
    </div>
  );
};