'use server';

/**
 * @fileOverview Provides adaptive study suggestions based on user performance.
 *
 * - getStudySuggestions - A function that provides study suggestions based on the user's performance data.
 * - StudySuggestionsInput - The input type for the getStudySuggestions function.
 * - StudySuggestionsOutput - The return type for the getStudySuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StudySuggestionsInputSchema = z.object({
  progressData: z
    .string()
    .describe(
      'A stringified JSON object containing the user\u2019s performance data on practice questions. It should include topics and their corresponding scores.'
    ),
  currentTopic: z
    .string()
    .optional()
    .describe(
      'The topic that the student is currently studying.  Do not suggest this topic.  Optional.'
    ),
});
export type StudySuggestionsInput = z.infer<typeof StudySuggestionsInputSchema>;

const StudySuggestionsOutputSchema = z.object({
  suggestedTopics: z
    .array(z.string())
    .describe(
      'An array of topics suggested for further study, based on the user\u2019s performance data.'
    ),
});
export type StudySuggestionsOutput = z.infer<typeof StudySuggestionsOutputSchema>;

export async function getStudySuggestions(
  input: StudySuggestionsInput
): Promise<StudySuggestionsOutput> {
  return studySuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'studySuggestionsPrompt',
  input: {schema: StudySuggestionsInputSchema},
  output: {schema: StudySuggestionsOutputSchema},
  prompt: `You are an AI-powered study assistant that provides personalized study suggestions to students based on their performance data.

Analyze the following student performance data, and suggest topics for further study.  Do not suggest topics that the student is already studying, if available. The data is formatted as a JSON string:

Performance Data: {{{progressData}}}

Based on this data, recommend topics that the student should focus on to improve their understanding of the subject.  Do not recommend more than 3 topics, and each topic should be on a separate line.

Ensure that the suggested topics are relevant to the student's areas of weakness as indicated by the performance data.  Do not make up topics, only suggest valid topics that would be part of the Physics 9709 Cambridge syllabus.

Return the suggested topics as a JSON array of strings.
`,
});

const studySuggestionsFlow = ai.defineFlow(
  {
    name: 'studySuggestionsFlow',
    inputSchema: StudySuggestionsInputSchema,
    outputSchema: StudySuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
