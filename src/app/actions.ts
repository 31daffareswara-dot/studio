'use server';

import { generatePracticeQuestions as genQuestions, GeneratePracticeQuestionsInput, GeneratePracticeQuestionsOutput } from '@/ai/flows/generate-practice-questions';
import { getStudySuggestions as genSuggestions, StudySuggestionsInput, StudySuggestionsOutput } from '@/ai/flows/adaptive-study-suggestions';

type ActionError = { error: string };

export async function generatePracticeQuestions(input: GeneratePracticeQuestionsInput): Promise<GeneratePracticeQuestionsOutput | ActionError> {
    try {
        const result = await genQuestions(input);
        return result;
    } catch (error) {
        console.error('Error generating practice questions:', error);
        return { error: 'An unexpected error occurred. Please try again.' };
    }
}

export async function getStudySuggestions(input: StudySuggestionsInput): Promise<StudySuggestionsOutput | ActionError> {
    try {
        const result = await genSuggestions(input);
        return result;
    } catch (error) {
        console.error('Error getting study suggestions:', error);
        return { error: 'An unexpected error occurred. Please try again.' };
    }
}
