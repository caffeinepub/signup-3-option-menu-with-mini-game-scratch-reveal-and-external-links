import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface LetterTilesProps {
  tileOrder: string[];
  onSwap: (index1: number, index2: number) => void;
  won: boolean;
}

export default function LetterTiles({ tileOrder, onSwap, won }: LetterTilesProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleTileClick = (index: number) => {
    if (won) return;

    if (selectedIndex === null) {
      setSelectedIndex(index);
    } else {
      onSwap(selectedIndex, index);
      setSelectedIndex(null);
    }
  };

  return (
    <div className="grid grid-cols-4 gap-4 md:gap-6">
      {tileOrder.map((letter, index) => (
        <Button
          key={index}
          onClick={() => handleTileClick(index)}
          className={`h-20 w-20 md:h-24 md:w-24 text-3xl font-bold transition-all duration-300 ${
            selectedIndex === index
              ? 'bg-gradient-to-br from-rose-500 to-pink-600 text-white scale-110 shadow-2xl'
              : won
              ? 'bg-gradient-to-br from-green-400 to-emerald-500 text-white shadow-xl'
              : 'bg-rose-200 hover:bg-rose-300 dark:bg-rose-800 dark:hover:bg-rose-700 text-rose-700 dark:text-rose-200'
          }`}
          disabled={won}
        >
          {letter}
        </Button>
      ))}
    </div>
  );
}
