import { z } from 'zod';
import { createStore } from 'zustand/vanilla';

export const Engine = z.enum(['browser-ai', 'api', 'local']);
export type Engine = z.infer<typeof Engine>;

export const Message = z.object({
  id: z.string(),
  role: z.enum(['user', 'assistant']),
  content: z.string(),
  engine: Engine.optional(),
});
export type Message = z.infer<typeof Message>;

/** Pergunta digitada pelo visitante. */
export const Question = z.string().trim().min(2).max(500);

/** Resposta esperada do endpoint de API (PUBLIC_CHAT_API_URL). */
export const ApiReply = z.object({ reply: z.string().min(1) });

type ChatState = {
  /** Agrupa os turnos de uma conversa no PostHog AI Observability ($ai_session_id). */
  conversationId: string;
  messages: Message[];
  thinking: boolean;
  engine: Engine | null;
  add: (message: Omit<Message, 'id'>) => string;
  update: (id: string, content: string) => void;
  setThinking: (thinking: boolean) => void;
  setEngine: (engine: Engine) => void;
  reset: () => void;
};

let seq = 0;
const nextId = () => `m${Date.now().toString(36)}${(seq++).toString(36)}`;

const newConversationId = () => globalThis.crypto?.randomUUID?.() ?? nextId();

export const chatStore = createStore<ChatState>()((set) => ({
  conversationId: newConversationId(),
  messages: [],
  thinking: false,
  engine: null,
  add: (message) => {
    const id = nextId();
    set((s) => ({ messages: [...s.messages, Message.parse({ ...message, id })] }));
    return id;
  },
  update: (id, content) => set((s) => ({ messages: s.messages.map((m) => (m.id === id ? { ...m, content } : m)) })),
  setThinking: (thinking) => set({ thinking }),
  setEngine: (engine) => set({ engine }),
  reset: () => set({ conversationId: newConversationId(), messages: [], thinking: false }),
}));

/** Adaptador para o contrato de store do Svelte ($chat no componente). */
export const chat = {
  subscribe(run: (state: ChatState) => void) {
    run(chatStore.getState());
    return chatStore.subscribe((state) => run(state));
  },
};
