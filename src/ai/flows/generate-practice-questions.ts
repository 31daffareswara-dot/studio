'use server';

/**
 * @fileOverview Practice question generation flow for Physics 9709 Cambridge.
 *
 * - generatePracticeQuestions - Generates practice questions based on a given topic.
 * - GeneratePracticeQuestionsInput - The input type for the generatePracticeQuestions function.
 * - GeneratePracticeQuestionsOutput - The return type for the generatePracticeQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePracticeQuestionsInputSchema = z.object({
  topic: z.string().describe('The specific physics topic to generate questions for.'),
  numQuestions: z.number().int().min(1).max(10).default(3).describe('The number of practice questions to generate.'),
});
export type GeneratePracticeQuestionsInput = z.infer<typeof GeneratePracticeQuestionsInputSchema>;

const GeneratePracticeQuestionsOutputSchema = z.object({
  questions: z.array(
    z.object({
      question: z.string().describe('A practice question on the specified topic.'),
      answer: z.string().describe('The answer to the practice question.'),
    })
  ).describe('A list of practice questions and their answers.'),
});
export type GeneratePracticeQuestionsOutput = z.infer<typeof GeneratePracticeQuestionsOutputSchema>;

export async function generatePracticeQuestions(input: GeneratePracticeQuestionsInput): Promise<GeneratePracticeQuestionsOutput> {
  return generatePracticeQuestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePracticeQuestionsPrompt',
  input: {schema: GeneratePracticeQuestionsInputSchema},
  output: {schema: GeneratePracticeQuestionsOutputSchema},
  prompt: `You are an expert physics teacher specializing in the Cambridge Physics 9709 syllabus. Generate {{numQuestions}} practice questions on the topic of {{topic}}, along with their answers. Format your response as a JSON object with a "questions" array. Each element in the array should have "question" and "answer" fields. The questions should be challenging and designed to test the student's understanding of the material. The answers should be concise and accurate.`,
});

const generatePracticeQuestionsFlow = ai.defineFlow(
  {
    name: 'generatePracticeQuestionsFlow',
    inputSchema: GeneratePracticeQuestionsInputSchema,
    outputSchema: GeneratePracticeQuestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
