import React, { useState, useEffect, useCallback } from 'react';
import { slides } from './data';
import { SlideRenderer } from './components/SlideRenderer';
import { ChevronRight, ChevronLeft, Menu } from 'lucide-react';

const App: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => (prev < slides.length - 1 ? prev + 1 : prev));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => (prev > 0 ? prev - 1 : prev));
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') nextSlide(); // RTL: Left arrow goes next content-wise in visual flow usually, but logical next is next. Let's stick to logical.
      if (e.key === 'ArrowRight') prevSlide();
      if (e.key === ' ') nextSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const progress = ((currentSlideIndex + 1) / slides.length) * 100;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col overflow-hidden selection:bg-indigo-200" dir="rtl">
      
      {/* Header / Top Bar */}
      <header className="bg-white shadow-sm p-4 flex justify-between items-center z-10">
         <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-lg shadow-lg flex items-center justify-center text-white font-bold text-xl">
                S
            </div>
            <h1 className="text-lg font-bold text-slate-700 hidden sm:block">מצגת חינוך STEM יסודי</h1>
         </div>
         <div className="text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
            שקף {currentSlideIndex + 1} מתוך {slides.length}
         </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-hidden flex items-center justify-center p-4 md:p-8">
         <div className="w-full h-full max-w-7xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200 relative flex flex-col">
            
            {/* Render Slide */}
            <div className="flex-1 overflow-y-auto custom-scrollbar relative">
                 <SlideRenderer data={slides[currentSlideIndex]} />
            </div>

            {/* Bottom Progress Bar inside Card */}
            <div className="h-1.5 bg-slate-100 w-full">
                <div 
                    className="h-full bg-gradient-to-l from-blue-500 to-indigo-600 transition-all duration-300 ease-out"
                    style={{ width: `${progress}%` }}
                />
            </div>
         </div>
      </main>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center items-center gap-6 pointer-events-none z-20">
          <button 
            onClick={prevSlide}
            disabled={currentSlideIndex === 0}
            className="pointer-events-auto p-4 rounded-full bg-white text-indigo-900 shadow-xl hover:bg-indigo-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-110 border border-slate-200"
            aria-label="Previous Slide"
          >
             <ChevronRight size={32} />
          </button>

          <button 
            onClick={nextSlide}
            disabled={currentSlideIndex === slides.length - 1}
            className="pointer-events-auto p-4 rounded-full bg-indigo-600 text-white shadow-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-110 hover:shadow-2xl ring-4 ring-indigo-100"
            aria-label="Next Slide"
          >
             <ChevronLeft size={32} />
          </button>
      </div>

    </div>
  );
};

export default App;