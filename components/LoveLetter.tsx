import React, { useState, useEffect } from 'react';
import { MessageConfig } from '../types';
import { Heart, Frown } from 'lucide-react';

interface LoveLetterProps {
  config: MessageConfig;
  onAccept: () => void;
}

const LoveLetter: React.FC<LoveLetterProps> = ({ config, onAccept }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [showQuestion, setShowQuestion] = useState(false);
  const [rejectionCount, setRejectionCount] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const fullText = config.body || "Will you be my Valentine?";

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      setDisplayedText((prev) => prev + fullText.charAt(index));
      index++;
      if (index === fullText.length) {
        clearInterval(timer);
        setTimeout(() => setShowQuestion(true), 1000);
      }
    }, 50);
    return () => clearInterval(timer);
  }, [fullText]);

  const handleNo = () => {
    setRejectionCount((prev) => prev + 1);
    
    const messages = [
      "Hmm... I think you misclicked! 😉",
      "My heart can't process that answer! Try again?",
      "Are you sure? Look at those puppy eyes! 🐶",
      "Error 404: Rejection not found.",
      "Okay, now you're just teasing me! 💖"
    ];
    
    setToastMessage(messages[rejectionCount % messages.length]);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="relative w-full max-w-2xl bg-[#fffcf5] text-gray-800 p-8 md:p-12 rounded-lg shadow-[0_0_50px_rgba(255,255,255,0.2)] animate-float">
      {/* Paper Texture Effect */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] pointer-events-none rounded-lg"></div>

      <div className="relative z-10 flex flex-col items-center">
        <h1 className="font-script text-5xl md:text-6xl text-rose-600 mb-8">My Dearest {config.recipientName || 'Love'},</h1>
        
        <div className="font-script text-3xl md:text-4xl leading-relaxed text-center min-h-[150px] mb-8 whitespace-pre-wrap">
          {displayedText}
          <span className="animate-pulse">|</span>
        </div>

        <p className="font-serif italic text-rose-400 self-end mb-12 mr-4">
          - Forever yours, {config.senderName || 'Secret Admirer'}
        </p>

        {showQuestion && (
          <div className="flex flex-col items-center space-y-6 animate-fade-in transition-opacity duration-1000">
            <div className="w-full h-px bg-rose-200 mb-6"></div>
            <p className="font-serif text-xl text-gray-600 mb-4">Will you make me the happiest person alive?</p>
            
            <div className="flex gap-6 md:gap-12">
              <button 
                onClick={onAccept}
                className="group relative px-8 py-3 bg-rose-500 text-white rounded-full font-serif text-lg shadow-lg hover:bg-rose-600 hover:shadow-rose-400/50 hover:scale-105 transition-all duration-300 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Heart className="fill-current w-5 h-5 animate-pulse" /> Yes, Always
                </span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </button>

              <button 
                onClick={handleNo}
                className="px-8 py-3 bg-gray-200 text-gray-500 rounded-full font-serif text-lg shadow-inner hover:bg-gray-300 transition-colors duration-300 flex items-center gap-2"
              >
                <Frown className="w-5 h-5" /> No...
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Toast Notification for 'No' */}
      {toastMessage && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-rose-800 text-white px-6 py-4 rounded-xl shadow-2xl z-50 text-center min-w-[300px] animate-bounce">
            <p className="font-serif text-lg">{toastMessage}</p>
        </div>
      )}
    </div>
  );
};

export default LoveLetter;