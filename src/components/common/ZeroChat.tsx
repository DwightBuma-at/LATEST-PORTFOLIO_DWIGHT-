import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUp } from 'lucide-react';
import { ZeroLine } from '@/components/common/ZeroLine';
import { CHAT_SUGGESTIONS, ZERO_CASE_STUDY, ZERO_GREETING, ZERO_NAME } from '@/data/zero';
import { getZeroAnswer, type ZeroAnswer } from '@/lib/zeroAnswers';

const THINKING_MS = 550;
const FOCUS_RING = 'focus-visible:ring-2 focus-visible:ring-[#D97757] focus-visible:outline-none';

export interface ChatMessage {
  id: number;
  from: 'visitor' | 'zero';
  text: string;
  link?: ZeroAnswer['link'];
}

interface ZeroChatProps {
  isVideo: boolean;
  isCaseStudy: boolean;
  /** Kept by ZeroGuide, so the chat is still there after closing the panel. */
  messages: ChatMessage[];
  onMessagesChange: (update: (messages: ChatMessage[]) => ChatMessage[]) => void;
  onOpenLink: (to: string) => void;
}

export function ZeroChat({
  isVideo,
  isCaseStudy,
  messages,
  onMessagesChange,
  onOpenLink,
}: ZeroChatProps) {
  const [question, setQuestion] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  // Only a new answer is typed out. Older ones show at once when the panel opens again.
  const [typingId, setTypingId] = useState<number | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef(0);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, isThinking]);

  const ask = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isThinking) return;
    const id = messages.length;
    onMessagesChange((list) => [...list, { id, from: 'visitor', text: trimmed }]);
    setQuestion('');
    setIsThinking(true);
    timerRef.current = window.setTimeout(() => {
      onMessagesChange((list) => [
        ...list,
        { id: id + 1, from: 'zero', ...getZeroAnswer(trimmed, isVideo) },
      ]);
      setTypingId(id + 1);
      setIsThinking(false);
    }, THINKING_MS);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    ask(question);
  };

  const greeting = isCaseStudy
    ? ZERO_CASE_STUDY
    : isVideo
      ? ZERO_GREETING.video.join('\n')
      : ZERO_GREETING.web.join('\n');
  const suggestions = isVideo ? CHAT_SUGGESTIONS.video : CHAT_SUGGESTIONS.web;

  return (
    <div>
      <div
        ref={listRef}
        role="log"
        aria-label={`Chat with ${ZERO_NAME}`}
        tabIndex={0}
        className={`-mx-1 max-h-[min(300px,38dvh)] space-y-2.5 overflow-y-auto rounded-md px-1 py-1 text-[14px] leading-[1.5] text-[#141413] ${FOCUS_RING}`}
      >
        <p className="w-fit max-w-[92%] rounded-2xl rounded-tl-sm bg-[#F4F1EA] px-3.5 py-2.5 whitespace-pre-line">
          {messages.length === 0 ? <ZeroLine key={greeting} text={greeting} /> : greeting}
        </p>
        {messages.map((message) =>
          message.from === 'visitor' ? (
            <p
              key={message.id}
              className="ml-auto w-fit max-w-[88%] rounded-2xl rounded-tr-sm bg-[#D97757] px-3.5 py-2.5 [overflow-wrap:anywhere]"
            >
              {message.text}
            </p>
          ) : (
            <div
              key={message.id}
              className="w-fit max-w-[92%] rounded-2xl rounded-tl-sm bg-[#F4F1EA] px-3.5 py-2.5 [overflow-wrap:anywhere]"
            >
              {message.id === typingId ? <ZeroLine text={message.text} /> : message.text}
              {message.link ? (
                <button
                  type="button"
                  onClick={() => message.link && onOpenLink(message.link.to)}
                  className={`mt-1.5 block rounded-sm text-left font-medium text-[#1D4ED8] underline underline-offset-2 hover:text-[#1E40AF] ${FOCUS_RING}`}
                >
                  {message.link.label}
                </button>
              ) : null}
            </div>
          ),
        )}
        {isThinking ? (
          <p className="flex w-fit gap-1 rounded-2xl rounded-tl-sm bg-[#F4F1EA] px-3.5 py-4">
            <span className="sr-only">{ZERO_NAME} is typing</span>
            {[0, 1, 2].map((dot) => (
              <span
                key={dot}
                aria-hidden="true"
                style={{ animationDelay: `${dot * 120}ms` }}
                className="h-1.5 w-1.5 rounded-full bg-[#8A8882] motion-safe:animate-bounce"
              />
            ))}
          </p>
        ) : null}
      </div>

      {messages.length === 0 && !isThinking ? (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => ask(suggestion)}
              className={`rounded-full border border-[#E2E2DD] bg-white px-3 py-1.5 text-[13px] text-[#141413] transition-colors hover:bg-[#F4F4F2] ${FOCUS_RING}`}
            >
              {suggestion}
            </button>
          ))}
        </div>
      ) : null}

      <form
        onSubmit={handleSubmit}
        autoComplete="off"
        className="mt-3 flex items-center gap-1.5 rounded-xl border border-[#D6D5CF] bg-white py-1 pr-1 pl-3 focus-within:border-[#D97757]"
      >
        <label htmlFor="zero-question" className="sr-only">
          Ask {ZERO_NAME} a question
        </label>
        <input
          id="zero-question"
          type="text"
          value={question}
          maxLength={200}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder={`Ask ${ZERO_NAME} a question`}
          className="h-9 min-w-0 flex-1 bg-transparent text-[16px] text-[#141413] outline-none placeholder:text-[#6B6A65] sm:text-[14px]"
        />
        <button
          type="submit"
          aria-label="Send question"
          disabled={!question.trim() || isThinking}
          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#D97757] text-[#141413] transition-opacity disabled:opacity-40 ${FOCUS_RING}`}
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
