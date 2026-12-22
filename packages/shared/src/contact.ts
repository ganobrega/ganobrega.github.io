import { z } from 'zod';
import { LOCALES } from './views';

export const CONTACT_SUBJECTS = ['project', 'job', 'consulting', 'other'] as const;

export const contactRequestSchema = z.object({
  name: z.string().trim().min(1).max(80),
  reply: z.string().trim().min(3).max(120),
  subject: z.enum(CONTACT_SUBJECTS),
  message: z.string().trim().min(10).max(1500),
  locale: z.enum(LOCALES),
  website: z.string().max(200).optional(),
});

export type ContactRequest = z.infer<typeof contactRequestSchema>;

export type ContactResponse = { ok: true } | { ok: false; error: 'invalid' | 'rate_limited' | 'origin' };

export type ContactMessage = {
  id: number;
  createdAt: string;
  name: string;
  reply: string;
  subject: (typeof CONTACT_SUBJECTS)[number];
  message: string;
  locale: (typeof LOCALES)[number];
  read: boolean;
};
