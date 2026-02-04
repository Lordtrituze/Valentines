import React, { useState, useRef, useEffect } from 'react';
import { AppStep, MessageConfig } from './types';
import Background from './components/Background';
import Envelope from './components/Envelope';
import LoveLetter from './components/LoveLetter';
import Dashboard from './components/Dashboard';
import { Volume2, VolumeX } from 'lucide-react';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>('envelope');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  
  // NOTE: To use the specific "Iyawo Mi" song you attached, 
  // place the 'iyawo_mi.mp3' file in your public folder and uncomment the line below:
  // const [audioSrc] = useState("/iyawo_mi.mp3");
  
  // Fallback romantic track (Piano/Love theme)
  const [audioSrc] = useState("https://assets.mixkit.co/music/preview/mixkit-beautiful-dream-493.mp3");
  
  // Hardcoded Configuration for Fesojaye & Adesewa
  const [senderName] = useState('Fesojaye');
  const [recipientName] = useState('Adesewa');
  
  // FIXED: Corrected "Bing" to "Being"
  const [messageBody] = useState(`Being with you has been one of the easiest and best parts of my life. You make ordinary days feel special just by being you, your smile, your voice, your energy, all of it. I honestly didn’t think my heart could feel this calm and this excited about one person at the same time.

So I don’t want to assume… I want to ask you properly.
Will you be my Valentine this year and let me spoil you with all the love you deserve? ❤️

No matter what we do, as long as it’s with you, I know it’ll be perfect.`);

  const audioRef = useRef<HTMLAudioElement>(null);

  // Auto-play music on first interaction (Envelope Open)
  const handleInteraction = () => {
    if (audioRef.current) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(error => console.log("Audio autoplay prevented by browser:", error));
      }
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(console.error);
    }
    setIsPlaying(!isPlaying);
  };

  const handleEnvelopeOpen = () => {
    handleInteraction();
    setStep('reading');
  };

  const handleAcceptance = () => {
    setStep('dashboard');
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4">
      {/* Background Effects */}
      <Background />
      
      {/* Audio Element */}
      <audio 
        ref={audioRef} 
        loop 
        crossOrigin="anonymous"
        src={audioSrc} 
        onError={(e) => console.error("Audio failed to load", e)}
      />

      {/* Music Controls (Upload removed as requested) */}
      <div className="fixed top-6 right-6 z-50 flex items-center gap-3">
          {/* Play/Pause Button */}
          <button 
            onClick={toggleMusic}
            className="bg-white/10 hover:bg-white/20 backdrop-blur-md p-3 rounded-full text-white transition-all shadow-lg border border-white/20 group"
          >
            {isPlaying ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6 opacity-70" />}
            <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-black/50 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {isPlaying ? 'Pause Music' : 'Play Music'}
            </span>
          </button>
      </div>

      {/* Main Content Area */}
      <div className="w-full relative z-10 flex flex-col items-center justify-center">
        
        {/* Step 1: Envelope */}
        {step === 'envelope' && (
          <Envelope 
            onOpen={handleEnvelopeOpen} 
            senderName={senderName}
          />
        )}

        {/* Step 2: Letter Reading */}
        {step === 'reading' && (
          <LoveLetter 
            config={{ senderName, recipientName, body: messageBody }}
            onAccept={handleAcceptance}
          />
        )}

        {/* Step 3: Dashboard */}
        {step === 'dashboard' && (
          <Dashboard senderName={senderName} recipientName={recipientName} />
        )}

      </div>
    </div>
  );
};

export default App;