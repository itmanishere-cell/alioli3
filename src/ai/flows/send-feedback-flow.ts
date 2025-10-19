'use server';

/**
 * @fileOverview A Genkit flow for sending feedback emails.
 *
 * - sendFeedback: A function that processes feedback submissions.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { SendFeedbackInput, SendFeedbackOutput } from './feedback-schemas';


// This is a placeholder for a real email sending tool.
// In a real application, you would replace this with a call to a service
// like SendGrid, Resend, or another email API.
const sendEmailTool = ai.defineTool(
  {
    name: 'sendEmail',
    description: 'Sends an email with the provided content.',
    inputSchema: z.object({
      to: z.string(),
      subject: z.string(),
      body: z.string(),
    }),
    outputSchema: z.object({
      success: z.boolean(),
    }),
  },
  async (input) => {
    console.log('--- SENDING EMAIL (SIMULATED) ---');
    console.log(`To: ${input.to}`);
    console.log(`Subject: ${input.subject}`);
    console.log(`Body: \n${input.body}`);
    console.log('---------------------------------');
    // In a real implementation, this would make an API call.
    // For now, we just simulate a successful send.
    return { success: true };
  }
);

const feedbackFlow = ai.defineFlow(
  {
    name: 'feedbackFlow',
    inputSchema: SendFeedbackInput,
    outputSchema: SendFeedbackOutput,
  },
  async (input) => {
    const emailBody = `
      New feedback received:

      Name: ${input.name}
      Phone: ${input.phone || 'Not provided'}
      
      Message:
      ${input.message}
    `;

    const result = await sendEmailTool({
      to: 'hakhashojaei@gmail.com',
      subject: `New Feedback from ${input.name}`,
      body: emailBody,
    });

    return { success: result.success };
  }
);

export async function sendFeedback(
  input: z.infer<typeof SendFeedbackInput>
): Promise<z.infer<typeof SendFeedbackOutput>> {
  return feedbackFlow(input);
}
