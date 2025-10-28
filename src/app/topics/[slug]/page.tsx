import { notFound } from 'next/navigation';
import { topics } from '@/lib/data';
import { ConceptExplanation } from '@/components/topics/concept-explanation';
import { InteractiveSimulation } from '@/components/topics/interactive-simulation';
import { PracticeQuestions } from '@/components/topics/practice-questions';
import { Separator } from '@/components/ui/separator';

export function generateStaticParams() {
  return topics.map((topic) => ({
    slug: topic.slug,
  }));
}

export default function TopicDetailPage({ params }: { params: { slug: string } }) {
  const topic = topics.find((t) => t.slug === params.slug);

  if (!topic) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">{topic.title}</h1>
        <p className="mt-4 text-xl text-muted-foreground">{topic.description}</p>
      </header>

      <Separator />

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ConceptExplanation explanation={topic.explanation} />
        </div>
        <div className="space-y-8 lg:col-span-1">
          <InteractiveSimulation />
          <PracticeQuestions topic={topic.title} />
        </div>
      </div>
    </div>
  );
}
