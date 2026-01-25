import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Button } from '@/shared/ui/button';
import { triggerAudioEvent, AUDIO_EVENTS } from '@/data/audio-system';

interface NavigationBarProps {
  onBack: () => void;
  extraButtons?: React.ReactNode;
  position?: 'top-left' | 'top-right' | 'relative';
  label?: string;
  className?: string;
}

const NavigationBar: React.FC<NavigationBarProps> = ({
  onBack,
  extraButtons,
  position = 'top-left',
  label = '返回',
  className = ''
}) => {
  const positionClasses = {
    'top-left': 'fixed top-4 left-4 z-50',
    'top-right': 'fixed top-4 right-4 z-50',
    'relative': 'relative'
  };

  return (
    <div className={`${positionClasses[position]} flex gap-3 items-center ${className}`}>
      <Button
        onClick={() => {
          triggerAudioEvent(AUDIO_EVENTS.UI.BUTTON_CLICK);
          onBack();
        }}
        onMouseEnter={() => triggerAudioEvent(AUDIO_EVENTS.UI.BUTTON_HOVER)}
        variant="outline"
        className="bg-black/40 backdrop-blur-md border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400/50 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all duration-300 h-10 px-4 group"
      >
        <ChevronRight className="w-4 h-4 mr-1 rotate-180 group-hover:-translate-x-1 transition-transform" />
        <span className="font-bold tracking-wider font-mono">{label}</span>
      </Button>
      {extraButtons}
    </div>
  );
};

export default NavigationBar;
