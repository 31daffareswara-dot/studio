import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface ConceptExplanationProps {
  explanation: string;
}

export function ConceptExplanation({ explanation }: ConceptExplanationProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Detailed Explanation</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="prose prose-sm sm:prose-base dark:prose-invert max-w-none text-foreground"
          dangerouslySetInnerHTML={{ __html: explanation }}
        />
      </CardContent>
    </Card>
  );
}
