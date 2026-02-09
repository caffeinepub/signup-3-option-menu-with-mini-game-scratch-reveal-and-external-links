import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useEnjoyGame } from '@/hooks/useEnjoyGame';
import GlowingButtonGrid from '@/components/enjoy/GlowingButtonGrid';
import LetterTiles from '@/components/enjoy/LetterTiles';

export default function EnjoyPage() {
  const navigate = useNavigate();
  const {
    gameState,
    instruction,
    started,
    glowingIndex,
    won,
    handleStart,
    handleButtonClick,
    handleTileSwap,
    tileOrder,
  } = useEnjoyGame();

  return (
    <div className="min-h-screen flex flex-col p-4 md:p-8">
      <div className="mb-4">
        <Button
          variant="ghost"
          onClick={() => navigate({ to: '/menu' })}
          className="text-rose-600 hover:text-rose-700 hover:bg-rose-100 dark:text-rose-400 dark:hover:bg-rose-950"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Menu
        </Button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center space-y-8">
        {instruction && (
          <div className="w-full max-w-2xl p-4 bg-rose-100 dark:bg-rose-900/30 border-2 border-rose-300 dark:border-rose-700 rounded-lg shadow-lg">
            <p className="text-center text-lg md:text-xl font-semibold text-rose-700 dark:text-rose-300">
              {instruction}
            </p>
          </div>
        )}

        {won && (
          <div className="w-full max-w-2xl p-6 bg-gradient-to-r from-rose-400 to-pink-500 rounded-lg shadow-2xl animate-pulse">
            <p className="text-center text-2xl md:text-3xl font-bold text-white">
              🎉 Congratulations, you win! 🎉
            </p>
          </div>
        )}

        {gameState === 'tiles' ? (
          <LetterTiles tileOrder={tileOrder} onSwap={handleTileSwap} won={won} />
        ) : (
          <GlowingButtonGrid
            gameState={gameState}
            started={started}
            glowingIndex={glowingIndex}
            onButtonClick={handleButtonClick}
          />
        )}

        {!started && gameState === 'initial' && (
          <Button
            onClick={handleStart}
            size="lg"
            className="h-14 px-12 text-lg bg-rose-500 hover:bg-rose-600 text-white shadow-xl"
          >
            Start
          </Button>
        )}

        {won && (
          <Button
            onClick={() => navigate({ to: '/menu' })}
            size="lg"
            className="h-14 px-12 text-lg bg-rose-500 hover:bg-rose-600 text-white shadow-xl"
          >
            Back to Menu
          </Button>
        )}
      </div>
    </div>
  );
}
