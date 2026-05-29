import React, { HTMLAttributes } from 'react';
import { ImageIcon } from 'lucide-react';
import { cn } from './utils';

export function ImagePlaceholder({ 
  text = "Sugestão de Imagem Aqui", 
  className 
}: { 
  text?: string; 
  className?: string;
}) {
  return (
    <div 
      className={cn(
        "relative overflow-hidden flex flex-col items-center justify-center animate-pulse bg-gradient-to-br from-[#8C9C8A]/20 to-[#D4AF37]/20 rounded-2xl",
        className || "w-full h-full min-h-[300px]"
      )}
    >
      <div className="absolute inset-0 bg-white/5 backdrop-blur-[2px]"></div>
      <div className="relative z-10 flex flex-col items-center gap-3 text-text-muted">
        <ImageIcon className="w-10 h-10 opacity-70" strokeWidth={1.5} />
        <span className="font-sans font-medium text-sm tracking-wide opacity-80 uppercase">{text}</span>
      </div>
    </div>
  );
}
