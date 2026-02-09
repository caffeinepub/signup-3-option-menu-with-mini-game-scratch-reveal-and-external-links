import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, Sparkles, Star } from 'lucide-react';

export default function MenuPage() {
  const navigate = useNavigate();

  const menuOptions = [
    {
      title: 'Enjoy',
      description: 'Play a fun interactive game',
      icon: Sparkles,
      path: '/enjoy',
      gradient: 'from-rose-400 to-pink-500',
    },
    {
      title: 'Today Special',
      description: 'Discover something special',
      icon: Heart,
      path: '/today-special',
      gradient: 'from-pink-400 to-rose-500',
    },
    {
      title: 'Old Memory',
      description: 'Revisit cherished moments',
      icon: Star,
      path: '/old-memory',
      gradient: 'from-orange-400 to-rose-500',
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-4xl space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl md:text-5xl font-bold text-rose-600 dark:text-rose-400">
            Choose Your Journey
          </h1>
          <p className="text-lg text-muted-foreground">
            Select an option to continue
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {menuOptions.map((option) => {
            const Icon = option.icon;
            return (
              <Card
                key={option.path}
                className="cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl border-rose-200 dark:border-rose-800 overflow-hidden group"
                onClick={() => navigate({ to: option.path })}
              >
                <div className={`h-2 bg-gradient-to-r ${option.gradient}`} />
                <CardHeader className="text-center space-y-4 pb-4">
                  <div className="flex justify-center">
                    <div className={`p-4 rounded-full bg-gradient-to-br ${option.gradient} shadow-lg group-hover:scale-110 transition-transform`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <CardTitle className="text-2xl text-rose-600 dark:text-rose-400">
                    {option.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center pb-6">
                  <CardDescription className="text-base">
                    {option.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
