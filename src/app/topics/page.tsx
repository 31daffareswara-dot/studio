import { TopicCard } from '@/components/topics/topic-card';
import { topics } from '@/lib/data';

export default function TopicsPage() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {topics.map((topic) => (
        <TopicCard key={topic.slug} topic={topic} />
      ))}
    </div>
  );
}
