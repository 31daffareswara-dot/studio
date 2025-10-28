import { topics } from '@/lib/data';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function ConceptMap() {
  const topicGroups = [
    {
      title: 'Mechanics',
      topics: topics.filter(t => ['kinematics', 'dynamics', 'work-energy-power'].includes(t.slug))
    },
    {
      title: 'Matter & Materials',
      topics: topics.filter(t => ['forces-density-pressure'].includes(t.slug))
    },
    {
      title: 'Oscillations & Waves',
      topics: topics.filter(t => ['waves', 'superposition'].includes(t.slug))
    },
    {
      title: 'Electricity',
      topics: topics.filter(t => ['electric-fields'].includes(t.slug))
    }
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Physics Concept Map</CardTitle>
        <CardDescription>A visual guide to the relationships between key topics in the Cambridge 9709 syllabus.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-12">
          {topicGroups.map(group => (
            <div key={group.title}>
              <h3 className="mb-4 text-xl font-semibold text-primary">{group.title}</h3>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                {group.topics.map((topic, index) => (
                  <div key={topic.slug} className="flex items-center gap-x-6 gap-y-4">
                    <div className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg shadow-sm transform transition-transform hover:scale-105">
                      {topic.title}
                    </div>
                    {index < group.topics.length - 1 && (
                      <ArrowRight className="text-muted-foreground shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
