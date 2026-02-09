import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import ScratchCard from '@/components/today-special/ScratchCard';
import GlowingHeart from '@/components/today-special/GlowingHeart';

export default function TodaySpecialPage() {
  const navigate = useNavigate();
  const [revealed, setRevealed] = useState(false);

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

      <div className="flex-1 flex flex-col items-center justify-center space-y-8 max-w-7xl mx-auto w-full">
        {!revealed && (
          <div className="p-4 bg-rose-100 dark:bg-rose-900/30 border-2 border-rose-300 dark:border-rose-700 rounded-lg shadow-lg">
            <p className="text-center text-xl font-semibold text-rose-700 dark:text-rose-300">
              Scratch to reveal
            </p>
          </div>
        )}

        <ScratchCard onReveal={() => setRevealed(true)}>
          <GlowingHeart />
        </ScratchCard>

        {revealed && (
          <>
            <div className="w-full max-w-3xl p-8 bg-white/80 dark:bg-rose-950/50 backdrop-blur-sm border-2 border-rose-300 dark:border-rose-700 rounded-2xl shadow-2xl">
              <div className="text-rose-800 dark:text-rose-200 text-lg md:text-xl leading-relaxed whitespace-pre-line text-center font-serif">
                {`आज थोडा प्यार जता दूं क्या, 
तुम मेरी हो सबको बता दूं क्या !
तेरी कलाई जो पकड लू मैं, 
हाय ! मेरी जान गवादू क्या !
मेरा कमरा बहुत उदास सा है, 
तेरी एक तस्वीर लगा दूं क्या !
तुझे लिखने में दिन चला गया, सोचने में रात बितादूं क्या !
तुझ पे ये जन्दिगी तमाम की है, कहो तो मेरी डायरी दिखादु क्या । `}
              </div>
            </div>

            <Button
              onClick={() => navigate({ to: '/menu' })}
              size="lg"
              className="h-14 px-12 text-lg bg-rose-500 hover:bg-rose-600 text-white shadow-xl"
            >
              Back to Menu
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
