'use client';

import { useState } from 'react';
import { Lightbulb, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { getStudySuggestions } from '@/app/actions';
import type { Progress } from '@/lib/types';

interface StudySuggestionsProps {
    progressData: Progress[];
}

export function StudySuggestions({ progressData }: StudySuggestionsProps) {
    const [suggestions, setSuggestions] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGetSuggestions = async () => {
        setIsLoading(true);
        setError(null);
        setSuggestions([]);

        const result = await getStudySuggestions({
            progressData: JSON.stringify(progressData),
        });

        if (result.error) {
            setError(result.error);
        } else if ('suggestedTopics' in result && result.suggestedTopics) {
            setSuggestions(result.suggestedTopics);
        }
        setIsLoading(false);
    };

    return (
        <Card className="h-full flex flex-col">
            <CardHeader>
                <CardTitle>AI Study Coach</CardTitle>
                <CardDescription>Personalized suggestions on what to study next.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col flex-grow">
                <Button onClick={handleGetSuggestions} disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Lightbulb className="mr-2 h-4 w-4" />}
                    Suggest Topics
                </Button>

                <div className="mt-6 flex-grow">
                    {isLoading && (
                        <div className="flex items-center justify-center h-full">
                            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                        </div>
                    )}

                    {error && <p className="text-sm text-destructive">{error}</p>}
                    
                    {!isLoading && !error && suggestions.length === 0 && (
                        <div className="text-center text-muted-foreground text-sm h-full flex flex-col items-center justify-center">
                            <Lightbulb className="w-10 h-10 mb-2"/>
                            <p>Click the button to get your personalized study plan.</p>
                        </div>
                    )}

                    {suggestions.length > 0 && (
                        <div className="space-y-3">
                            <h3 className="font-semibold text-foreground">Recommended Topics:</h3>
                            <ul className="space-y-2">
                                {suggestions.map((topic, index) => (
                                    <li key={index} className="flex items-start p-3 bg-secondary/50 rounded-md">
                                        <Lightbulb className="w-4 h-4 mr-3 mt-1 text-primary flex-shrink-0" />
                                        <span className="text-sm">{topic}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
