import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';
import { noMessages } from './valentine/noMessages';

function App() {
  const [answered, setAnswered] = useState(false);
  const [noClickCount, setNoClickCount] = useState(0);
  const [isWobbling, setIsWobbling] = useState(false);

  const handleNoClick = () => {
    setNoClickCount((prev) => prev + 1);
    setIsWobbling(true);
    setTimeout(() => setIsWobbling(false), 500);
  };

  const handleYesClick = () => {
    setAnswered(true);
  };

  const currentNoMessage = noMessages[noClickCount % noMessages.length];

  if (answered) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-100 via-pink-50 to-red-50 dark:from-rose-950 dark:via-pink-950 dark:to-red-950 p-4">
        <div className="absolute inset-0 bg-[url('/assets/generated/valentine-bg.dim_1920x1080.png')] bg-cover bg-center opacity-20" />
        <div className="relative z-10 text-center space-y-8 animate-in fade-in zoom-in duration-700">
          <div className="flex justify-center">
            <img
              src="/assets/generated/valentine-cute.dim_480x480.gif"
              alt="Celebration"
              className="w-80 h-80 rounded-3xl shadow-2xl"
            />
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-3">
              <Heart className="w-8 h-8 text-rose-600 dark:text-rose-400 fill-current animate-pulse" />
              <h1 className="text-5xl md:text-6xl font-bold text-rose-900 dark:text-rose-100 tracking-tight">
                I love you Tejal
              </h1>
              <Heart className="w-8 h-8 text-rose-600 dark:text-rose-400 fill-current animate-pulse" />
            </div>
            <p className="text-3xl md:text-4xl font-semibold text-rose-700 dark:text-rose-300 italic">
              - yours Naya
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-100 via-pink-50 to-red-50 dark:from-rose-950 dark:via-pink-950 dark:to-red-950 p-4">
      <div className="absolute inset-0 bg-[url('/assets/generated/valentine-bg.dim_1920x1080.png')] bg-cover bg-center opacity-20" />
      
      <div className="relative z-10 max-w-2xl w-full">
        <div className="bg-white/90 dark:bg-rose-900/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 space-y-8 border-4 border-rose-200 dark:border-rose-700">
          <div className="text-center space-y-6">
            <div className="flex justify-center gap-2">
              <Heart className="w-12 h-12 text-rose-500 fill-current animate-bounce" />
              <Heart className="w-16 h-16 text-rose-600 fill-current animate-pulse" />
              <Heart className="w-12 h-12 text-rose-500 fill-current animate-bounce" />
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-rose-900 dark:text-rose-100 tracking-tight">
              Hey Tejal! 💕
            </h1>
            
            <div className="space-y-4 text-lg md:text-xl text-rose-800 dark:text-rose-200">
              <p className="leading-relaxed">
                Every moment with you feels like a dream come true. Your smile lights up my world, 
                and your laughter is my favorite melody.
              </p>
              <p className="leading-relaxed font-semibold text-2xl md:text-3xl text-rose-900 dark:text-rose-100">
                Will you be my Valentine? ❤️
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button
              onClick={handleYesClick}
              size="lg"
              className="text-xl px-12 py-8 bg-rose-600 hover:bg-rose-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 rounded-2xl font-bold"
            >
              Yes! 💖
            </Button>
            
            <Button
              onClick={handleNoClick}
              size="lg"
              variant="outline"
              className={`text-xl px-12 py-8 border-2 border-rose-400 text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-800 shadow-lg rounded-2xl font-bold ${
                isWobbling ? 'animate-[wiggle_0.5s_ease-in-out]' : ''
              }`}
            >
              No 😢
            </Button>
          </div>

          {noClickCount > 0 && (
            <div
              className="text-center p-4 bg-rose-100 dark:bg-rose-800 rounded-xl border-2 border-rose-300 dark:border-rose-600 animate-in slide-in-from-bottom duration-300"
              role="status"
              aria-live="polite"
            >
              <p className="text-lg md:text-xl text-rose-800 dark:text-rose-200 font-medium">
                {currentNoMessage}
              </p>
            </div>
          )}
        </div>

        <footer className="text-center mt-8 text-rose-700 dark:text-rose-300 text-sm">
          <p>
            © 2026. Built with <Heart className="inline w-4 h-4 fill-current text-rose-600" /> using{' '}
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-rose-900 dark:hover:text-rose-100 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
