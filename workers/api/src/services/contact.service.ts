import type { ContactMessage, ContactRequest } from '@ganobrega/shared';
import { and, count, desc, eq } from 'drizzle-orm';
import type { Db } from '../db/client';
import { contacts } from '../db/schema';
import { createVisitorService, today, type Visitor } from './visitor.service';

const MAX_PER_DAY = 3;

export type SubmitResult = 'sent' | 'ignored' | 'rate_limited';

export function createContactService(db: Db) {
  const visitors = createVisitorService(db);

  return {
    async submit(input: ContactRequest, visitor: Visitor): Promise<SubmitResult> {
      if (input.website || visitors.isBot(visitor)) return 'ignored';
      const day = today();
      const senderHash = await visitors.dailyHash(visitor, 'contact');
      const sent = await db
        .select({ total: count() })
        .from(contacts)
        .where(and(eq(contacts.senderHash, senderHash), eq(contacts.day, day)))
        .get();
      if ((sent?.total ?? 0) >= MAX_PER_DAY) return 'rate_limited';
      await db.insert(contacts).values({
        day,
        senderHash,
        name: input.name,
        reply: input.reply,
        subject: input.subject,
        message: input.message,
        locale: input.locale,
      });
      return 'sent';
    },

    async list({ unread = false } = {}): Promise<ContactMessage[]> {
      const query = db
        .select({
          id: contacts.id,
          createdAt: contacts.createdAt,
          name: contacts.name,
          reply: contacts.reply,
          subject: contacts.subject,
          message: contacts.message,
          locale: contacts.locale,
          read: contacts.read,
        })
        .from(contacts);
      return (unread ? query.where(eq(contacts.read, false)) : query).orderBy(desc(contacts.id)).all();
    },

    async markRead(id: number, read: boolean): Promise<boolean> {
      const row = await db.update(contacts).set({ read }).where(eq(contacts.id, id)).returning({ id: contacts.id }).get();
      return row !== undefined;
    },

    async remove(id: number): Promise<boolean> {
      const row = await db.delete(contacts).where(eq(contacts.id, id)).returning({ id: contacts.id }).get();
      return row !== undefined;
    },
  };
}

export type ContactService = ReturnType<typeof createContactService>;
