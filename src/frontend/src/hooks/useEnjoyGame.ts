import { useState, useEffect, useCallback } from 'react';

type GameState = 'initial' | 'moving' | 'stationary' | 'crack1' | 'crack2' | 'blast' | 'cascade' | 'tiles';

export function useEnjoyGame() {
  const [gameState, setGameState] = useState<GameState>('initial');
  const [started, setStarted] = useState(false);
  const [glowingIndex, setGlowingIndex] = useState(0);
  const [moveCount, setMoveCount] = useState(0);
  const [tapCount, setTapCount] = useState(0);
  const [instruction, setInstruction] = useState('');
  const [tileOrder, setTileOrder] = useState<string[]>(['I', 'L', 'O', 'V', 'E', 'Y', 'O', 'U']);
  const [won, setWon] = useState(false);

  const handleStart = useCallback(() => {
    setStarted(true);
    setGameState('moving');
    setInstruction('Catch the glowing button');
    // Set initial random position
    setGlowingIndex(Math.floor(Math.random() * 8));
  }, []);

  const handleButtonClick = useCallback((index: number) => {
    if (!started || index !== glowingIndex) return;

    if (gameState === 'moving') {
      setMoveCount((prev) => {
        const newCount = prev + 1;
        if (newCount >= 5) {
          // After 5th tap, transition to stationary while keeping current index
          setGameState('stationary');
        } else {
          // Move to a different random position (not the same index)
          let newIndex;
          do {
            newIndex = Math.floor(Math.random() * 8);
          } while (newIndex === index);
          setGlowingIndex(newIndex);
        }
        return newCount;
      });
    } else if (gameState === 'stationary') {
      setTapCount(1);
      setGameState('crack1');
    } else if (gameState === 'crack1') {
      setTapCount(2);
      setGameState('crack2');
    } else if (gameState === 'crack2') {
      setTapCount(3);
      setGameState('blast');
      setTimeout(() => {
        setGameState('cascade');
        setTimeout(() => {
          setGameState('tiles');
          setInstruction('Bring all tiles to the correct order (I LOVE YOU)');
        }, 2000);
      }, 500);
    }
  }, [started, glowingIndex, gameState]);

  const handleTileSwap = useCallback((index1: number, index2: number) => {
    setTileOrder((prev) => {
      const newOrder = [...prev];
      [newOrder[index1], newOrder[index2]] = [newOrder[index2], newOrder[index1]];
      
      // Check if correct order
      const correctOrder = ['I', 'L', 'O', 'V', 'E', 'Y', 'O', 'U'];
      const isCorrect = newOrder.every((letter, idx) => letter === correctOrder[idx]);
      
      if (isCorrect) {
        setWon(true);
        setInstruction('');
      }
      
      return newOrder;
    });
  }, []);

  return {
    gameState,
    started,
    glowingIndex,
    moveCount,
    tapCount,
    instruction,
    tileOrder,
    won,
    handleStart,
    handleButtonClick,
    handleTileSwap,
  };
}
