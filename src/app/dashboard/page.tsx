import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { ProgressOverview } from '@/components/dashboard/progress-overview';
import { StudySuggestions } from '@/components/dashboard/study-suggestions';
import { progressData, topics } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function DashboardPage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'dashboard-hero');

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="relative h-48 w-full md:h-64">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                data-ai-hint={heroImage.imageHint}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6">
              <h1 className="text-3xl font-bold text-white md:text-4xl">Welcome to Physics Insights</h1>
              <p className="mt-2 text-lg text-primary-foreground/80">Your journey to mastering Cambridge Physics 9709 starts here.</p>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ProgressOverview progressData={progressData} />
        </div>
        <div className="lg:col-span-1">
          <StudySuggestions progressData={progressData} />
        </div>
      </div>
    </div>
  );
}
