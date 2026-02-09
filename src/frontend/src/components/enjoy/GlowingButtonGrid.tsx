import { Button } from '@/components/ui/button';

interface GlowingButtonGridProps {
  gameState: string;
  started: boolean;
  glowingIndex: number;
  onButtonClick: (index: number) => void;
}

export default function GlowingButtonGrid({ gameState, started, glowingIndex, onButtonClick }: GlowingButtonGridProps) {
  const getButtonClass = (index: number) => {
    const isGlowing = index === glowingIndex && started;
    const baseClass = 'h-20 w-20 md:h-24 md:w-24 text-2xl font-bold transition-all duration-300';
    
    // Moving phase - add strong blink animation
    if (isGlowing && gameState === 'moving') {
      return `${baseClass} bg-gradient-to-br from-rose-400 to-pink-500 hover:from-rose-500 hover:to-pink-600 text-white shadow-2xl animate-strong-blink`;
    }
    
    // Stationary phase - highlighted but not blinking
    if (isGlowing && gameState === 'stationary') {
      return `${baseClass} bg-gradient-to-br from-rose-400 to-pink-500 hover:from-rose-500 hover:to-pink-600 text-white shadow-2xl`;
    }
    
    if (gameState === 'crack1' && index === glowingIndex) {
      return `${baseClass} bg-rose-300 dark:bg-rose-700 relative overflow-hidden`;
    }
    
    if (gameState === 'crack2' && index === glowingIndex) {
      return `${baseClass} bg-rose-400 dark:bg-rose-600 relative overflow-hidden`;
    }
    
    if (gameState === 'blast' && index === glowingIndex) {
      return `${baseClass} bg-gradient-to-br from-orange-500 to-red-600 scale-150 opacity-0`;
    }
    
    if (gameState === 'cascade') {
      return `${baseClass} bg-gradient-to-br from-orange-500 to-red-600 scale-150 opacity-0`;
    }
    
    return `${baseClass} bg-rose-200 hover:bg-rose-300 dark:bg-rose-800 dark:hover:bg-rose-700 text-rose-700 dark:text-rose-200`;
  };

  return (
    <div className="grid grid-cols-4 gap-4 md:gap-6">
      {Array.from({ length: 8 }).map((_, index) => (
        <Button
          key={index}
          onClick={() => onButtonClick(index)}
          className={getButtonClass(index)}
          disabled={gameState === 'blast' || gameState === 'cascade'}
        >
          {gameState === 'crack1' && index === glowingIndex && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full h-0.5 bg-rose-800 dark:bg-rose-200 rotate-45" />
            </div>
          )}
          {gameState === 'crack2' && index === glowingIndex && (
            <>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-0.5 bg-rose-900 dark:bg-rose-100 rotate-45" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-0.5 bg-rose-900 dark:bg-rose-100 -rotate-45" />
              </div>
            </>
          )}
        </Button>
      ))}
    </div>
  );
}
