import React, { useState, useEffect } from 'react';
import { PhotoMemory, DatePin } from '../types';
import { generateLovePoem } from '../services/geminiService';
import { Camera, MapPin, Sparkles, Upload, Clock, Image as ImageIcon } from 'lucide-react';

interface DashboardProps {
  senderName: string;
  recipientName: string;
}

const floralBorder = "border-[12px] border-double border-rose-200 rounded-xl relative before:absolute before:-inset-4 before:border-2 before:border-rose-100 before:rounded-2xl before:pointer-events-none";

const Dashboard: React.FC<DashboardProps> = ({ senderName, recipientName }) => {
  // Countdown State
  const [timeLeft, setTimeLeft] = useState<{days: number, hours: number, minutes: number, seconds: number} | null>(null);
  
  // Gallery State
  const [memories, setMemories] = useState<PhotoMemory[]>([]);
  
  // Poem State
  const [poem, setPoem] = useState<string | null>(null);
  const [isGeneratingPoem, setIsGeneratingPoem] = useState(false);

  // Map State
  const [pin, setPin] = useState<DatePin | null>(null);
  const [mapImage, setMapImage] = useState<string>('https://picsum.photos/800/400?blur=2');

  // Countdown Logic
  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();
      const currentYear = now.getFullYear();
      let target = new Date(currentYear, 1, 14); // Feb 14
      if (now > target) {
        target = new Date(currentYear + 1, 1, 14);
      }
      const diff = target.getTime() - now.getTime();
      
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    const timer = setInterval(calculateTime, 1000);
    calculateTime();
    return () => clearInterval(timer);
  }, []);

  // Handlers
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newMemories: PhotoMemory[] = Array.from(e.target.files).map((file: File) => ({
        id: Math.random().toString(36).substr(2, 9),
        url: URL.createObjectURL(file),
        type: file.type.startsWith('video') ? 'video' : 'image'
      }));
      setMemories(prev => [...prev, ...newMemories]);
    }
  };

  const handleMapImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
          const url = URL.createObjectURL(e.target.files[0]);
          setMapImage(url);
      }
  }

  const handlePoemGeneration = async () => {
    setIsGeneratingPoem(true);
    const result = await generateLovePoem(senderName, recipientName);
    setPoem(result);
    setIsGeneratingPoem(false);
  };

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPin({ x, y, label: '3. Adeola street, Shomolu' });
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 space-y-12 pb-24 animate-fade-in">
      
      {/* Header Message */}
      <div className="text-center space-y-4 mb-16">
        <h2 className="font-script text-6xl text-rose-100 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
          My Forever Valentine
        </h2>
        <p className="font-serif text-rose-200 text-xl max-w-2xl mx-auto">
          "You just made my world brighter. I can’t wait to make memories with you this Valentine’s Day and beyond."
        </p>
      </div>

      {/* Countdown Section */}
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 shadow-xl text-center">
        <div className="flex items-center justify-center gap-2 mb-6 text-rose-200">
            <Clock className="w-6 h-6" />
            <span className="uppercase tracking-widest font-serif">Counting Down To Our Day</span>
        </div>
        <div className="grid grid-cols-4 gap-4 max-w-2xl mx-auto">
          {[
            { label: 'Days', value: timeLeft?.days },
            { label: 'Hours', value: timeLeft?.hours },
            { label: 'Minutes', value: timeLeft?.minutes },
            { label: 'Seconds', value: timeLeft?.seconds }
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <span className="font-serif text-4xl md:text-6xl text-white font-bold drop-shadow-lg">
                {item.value !== undefined ? String(item.value).padStart(2, '0') : '--'}
              </span>
              <span className="text-rose-200 text-sm md:text-base uppercase tracking-wider mt-2">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Memory Gallery */}
        <div className={`bg-[#fff0f3] p-8 ${floralBorder} text-gray-800`}>
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-serif text-2xl text-rose-800 flex items-center gap-2">
              <Camera className="w-6 h-6" /> Our Memories
            </h3>
            <label className="cursor-pointer bg-rose-500 text-white px-4 py-2 rounded-full hover:bg-rose-600 transition-colors flex items-center gap-2 text-sm shadow-md">
              <Upload className="w-4 h-4" /> Add Photos
              <input type="file" className="hidden" onChange={handleFileUpload} accept="image/*,video/*" multiple />
            </label>
          </div>
          
          <div className="grid grid-cols-2 gap-4 max-h-[400px] overflow-y-auto p-2 scrollbar-thin">
            {memories.length === 0 ? (
                <div className="col-span-2 text-center py-12 text-rose-400 italic font-serif bg-white/50 rounded-lg border-2 border-dashed border-rose-200">
                    <Camera className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    Upload photos or videos to build our gallery...
                </div>
            ) : (
                memories.map((mem) => (
                <div key={mem.id} className="relative aspect-square rounded-lg overflow-hidden shadow-md group bg-white">
                    {mem.type === 'image' ? (
                    <img src={mem.url} alt="Memory" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    ) : (
                    <video src={mem.url} className="w-full h-full object-cover" controls />
                    )}
                </div>
                ))
            )}
          </div>
        </div>

        {/* Right Column Stack */}
        <div className="space-y-12">
            
            {/* Secret Poem Generator */}
            <div className="bg-gradient-to-br from-rose-900/50 to-rose-950/50 backdrop-blur-md border border-rose-500/30 rounded-2xl p-8 shadow-xl">
                <h3 className="font-serif text-2xl text-rose-100 mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-gold" /> Secret Love Poem
                </h3>
                
                <div className="min-h-[150px] flex items-center justify-center text-center p-6 bg-black/20 rounded-lg italic font-script text-2xl text-rose-200 mb-6 border border-white/5">
                    {isGeneratingPoem ? (
                        <span className="animate-pulse">Asking the stars for words...</span>
                    ) : (
                        poem || "Click below to reveal a secret message written just for you."
                    )}
                </div>

                <button 
                    onClick={handlePoemGeneration}
                    disabled={isGeneratingPoem}
                    className="w-full py-3 bg-white/10 hover:bg-white/20 border border-white/30 rounded-lg text-rose-100 transition-all font-serif uppercase tracking-widest text-sm"
                >
                    {isGeneratingPoem ? 'Writing...' : 'Generate Secret Poem'}
                </button>
            </div>

            {/* Location Map */}
            <div className={`bg-[#fffcf5] p-6 rounded-xl shadow-lg relative group`}>
               <div className="flex justify-between items-center mb-4">
                 <h3 className="font-serif text-2xl text-gray-800 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-rose-600" /> Where Our Story Continues
                 </h3>
                 <label className="cursor-pointer text-gray-400 hover:text-rose-600 transition-colors" title="Change Map Image">
                     <ImageIcon className="w-5 h-5" />
                     <input type="file" className="hidden" accept="image/*" onChange={handleMapImageUpload} />
                 </label>
               </div>
               
               <p className="text-gray-500 italic mb-4 text-sm">Tap anywhere on the map to pin our date location.</p>
               
               {/* Stylized Map Placeholder */}
               <div 
                className="relative w-full h-64 bg-rose-100 rounded-lg overflow-hidden cursor-crosshair border-2 border-rose-200 shadow-inner"
                onClick={handleMapClick}
                style={{
                    backgroundImage: `url('${mapImage}')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}
               >
                 <div className="absolute inset-0 bg-white/10 hover:bg-white/0 transition-colors duration-300"></div>
                 {/* Grid lines for map feel */}
                 <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)', backgroundSize: '40px 40px'}}></div>

                 {pin && (
                     <div 
                        className="absolute flex flex-col items-center -translate-x-1/2 -translate-y-full"
                        style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                     >
                         <MapPin className="w-8 h-8 text-rose-600 fill-rose-600 drop-shadow-md animate-bounce" />
                         <span className="bg-white text-rose-800 text-xs font-bold px-2 py-1 rounded shadow-md whitespace-nowrap border border-rose-100">{pin.label}</span>
                     </div>
                 )}
               </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;