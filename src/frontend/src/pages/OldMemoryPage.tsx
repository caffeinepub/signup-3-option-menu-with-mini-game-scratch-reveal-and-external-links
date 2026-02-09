import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function OldMemoryPage() {
  const handleStarClick = () => {
    window.open(
      'https://makebysuraj-rji.caffeine.xyz/#caffeineAdminToken=edfa6a9a6e0b9912a38ec99d2e965b4537647d1fe8c7d9cc14a9317f8f0cc157',
      '_blank'
    );
  };

  const handleMoonClick = () => {
    window.open('https://available-silver-96o-draft.caffeine.xyz/', '_blank');
  };

  const handleClose = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-2xl border-rose-200 dark:border-rose-800">
        <CardContent className="p-8 md:p-12 space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-3xl md:text-4xl font-bold text-rose-600 dark:text-rose-400">
              Old Memories
            </h1>
            <p className="text-lg text-muted-foreground">
              Revisit our special moments
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Button
              onClick={handleStarClick}
              size="lg"
              className="h-32 text-6xl bg-gradient-to-br from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white shadow-xl transition-all duration-300 hover:scale-105"
            >
              ⭐
            </Button>
            <Button
              onClick={handleMoonClick}
              size="lg"
              className="h-32 text-6xl bg-gradient-to-br from-indigo-400 to-purple-500 hover:from-indigo-500 hover:to-purple-600 text-white shadow-xl transition-all duration-300 hover:scale-105"
            >
              🌙
            </Button>
          </div>

          <div className="space-y-4 p-6 bg-rose-50 dark:bg-rose-900/20 rounded-lg border-2 border-rose-200 dark:border-rose-800">
            <p className="text-xl md:text-2xl font-semibold text-center text-rose-600 dark:text-rose-400">
              I love you
            </p>
            <p className="text-xl md:text-2xl font-semibold text-center text-rose-600 dark:text-rose-400">
              I miss you
            </p>
            <p className="text-xl md:text-2xl font-semibold text-center text-rose-600 dark:text-rose-400">
              I am always with you
            </p>
          </div>

          <Button
            onClick={handleClose}
            variant="outline"
            size="lg"
            className="w-full h-14 text-lg border-rose-300 text-rose-600 hover:bg-rose-100 dark:border-rose-700 dark:text-rose-400 dark:hover:bg-rose-950"
          >
            Close
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
