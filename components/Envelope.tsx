import React, { useState } from 'react';
import { SealType } from '../types';
import { Heart, Flower2, Stamp } from 'lucide-react';

interface EnvelopeProps {
  onOpen: () => void;
  senderName: string;
}

const Envelope: React.FC<EnvelopeProps> = ({ onOpen, senderName }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedSeal] = useState<SealType>('initials');

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);
    setTimeout(onOpen, 1500); // Allow animation to play
  };

  const getSealIcon = () => {
    switch (selectedSeal) {
      case 'heart': return <Heart className="text-rose-900 fill-rose-900 w-8 h-8" />;
      case 'rose': return <Flower2 className="text-rose-900 w-8 h-8" />;
      case 'initials': return <span className="font-script text-rose-900 font-bold text-2xl pt-1">{senderName.charAt(0) || 'L'}</span>;
      case 'classic': return <Stamp className="text-rose-900 w-8 h-8" />;
      default: return <Heart className="text-rose-900 w-8 h-8" />;
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] z-10 perspective-1000">
      <div 
        className="relative w-80 h-56 group cursor-pointer transition-transform hover:scale-105 duration-500" 
        onClick={handleOpen}
      >
        {/* Envelope Interior (Darker shade to show depth) */}
        <div className="absolute inset-0 bg-rose-900 rounded-lg shadow-2xl"></div>

        {/* The Letter (Inside) */}
        <div 
          className={`absolute left-4 right-4 bg-white shadow-md transition-all duration-1000 ease-in-out flex flex-col items-center justify-center p-6
            ${isOpen ? '-translate-y-32 z-30' : 'top-2 bottom-2 z-10'}
          `}
          style={{ height: '90%' }}
        >
            <div className="w-full h-1 bg-gray-100 mb-3 rounded"></div>
            <div className="w-full h-1 bg-gray-100 mb-3 rounded"></div>
            <div className="w-3/4 h-1 bg-gray-100 mb-3 rounded"></div>
            <div className="w-full h-1 bg-gray-100 mb-3 rounded"></div>
            <Heart className="w-8 h-8 text-rose-500 mt-4 fill-rose-500 opacity-20" />
        </div>

        {/* Envelope Pocket (The visible front part) */}
        {/* We use specific clip-paths to create the folded look without transparency issues */}
        
        {/* Left Flap */}
        <div className="absolute inset-0 z-20 bg-rose-300 rounded-bl-lg" style={{ clipPath: 'polygon(0 0, 50% 50%, 0 100%)' }}></div>
        
        {/* Right Flap */}
        <div className="absolute inset-0 z-20 bg-rose-300 rounded-br-lg" style={{ clipPath: 'polygon(100% 0, 50% 50%, 100% 100%)' }}></div>
        
        {/* Bottom Flap */}
        <div className="absolute inset-0 z-20 bg-rose-200 rounded-b-lg shadow-inner" style={{ clipPath: 'polygon(0 100%, 50% 50%, 100% 100%)' }}></div>

        {/* Top Flap (The Lid) */}
        <div 
          className={`absolute top-0 left-0 right-0 h-full z-40 origin-top transition-transform duration-1000 ease-in-out ${isOpen ? 'rotate-x-180' : ''}`}
        >
           {/* The Triangular Lid */}
           <div className="w-full h-1/2 bg-rose-400 rounded-t-lg shadow-md" style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}></div>
           
           {/* Wax Seal - Absolute positioned at the tip of the triangle */}
           {/* Tip is at 50% horizontal, 50% vertical of the container (since height is h-1/2 of full envelope which is h-full container... wait. 
               The div is h-full. The shape inside is h-1/2. 
               So the tip is at bottom of the shape, which is 50% of parent height.
           */}
           {!isOpen && (
             <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50">
                <div className="w-16 h-16 bg-red-700 rounded-full shadow-[0_4px_10px_rgba(0,0,0,0.4)] flex items-center justify-center border-4 border-red-800/50">
                  <div className="w-12 h-12 border border-red-900/20 rounded-full flex items-center justify-center ring-2 ring-red-600/50">
                      {getSealIcon()}
                  </div>
                </div>
             </div>
           )}
        </div>
      </div>
      
      <p className={`mt-32 font-serif text-rose-200 italic text-lg transition-opacity duration-500 ${isOpen ? 'opacity-0' : 'opacity-100 animate-pulse'}`}>
        Tap to open your letter...
      </p>
    </div>
  );
};

export default Envelope;