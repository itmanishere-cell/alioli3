/**
 * @fileOverview Zod schemas for the feedback flow.
 * This file is separate to avoid exporting non-function types from
 * a 'use server' file.
 */

import { z } from 'zod';

export const SendFeedbackInput = z.object({
  name: z.string().min(2, {
    message: 'Name must be at least 2 characters.',
  }),
  phone: z.string().optional(),
  message: z.string().min(10, {
    message: 'Message must be at least 10 characters.',
  }),
});

export const SendFeedbackOutput = z.object({
  success: z.boolean(),
});
