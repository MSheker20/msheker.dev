"use client";

import { useRef, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";

type Labels = Dictionary["pages"]["sorla"];
export type QuizQuestion = { text: string; options: string[]; correct: number; why: string };

const LETTERS = ["A", "B", "C", "D"];
// Sorla's option shapes: triangle, diamond, circle, square (so an option is never told apart by colour alone)
const SHAPES = ["M12 3 22 20H2Z", "M12 2 22 12 12 22 2 12Z", "M12 2a10 10 0 1 0 .01 0Z", "M3 3h18v18H3Z"];
const POINTS = 10;

/** Sorla introduces itself the way it is played: five questions about its features, ten points each. */
export function SorlaQuiz({ questions, labels }: { questions: QuizQuestion[]; labels: Labels }) {
  const [current, setCurrent] = useState(0);
  const [picks, setPicks] = useState<Record<number, number>>({});
  const heading = useRef<HTMLHeadingElement>(null);

  const q = questions[current];
  const pick = picks[current];
  const answered = pick !== undefined;
  const last = current === questions.length - 1;
  const score = questions.filter((x, i) => picks[i] === x.correct).length * POINTS;

  const answer = (i: number) => {
    if (!answered) setPicks({ ...picks, [current]: i });
  };
  const next = () => {
    if (last) setPicks({});
    setCurrent(last ? 0 : current + 1);
    // the button that had focus goes away with the answer: hand focus to the new question
    heading.current?.focus({ preventScroll: true });
  };

  return (
    <section aria-label={labels.quiz} className="quiz">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label={labels.quiz} className="flex gap-2">
          {questions.map((x, i) => (
            <button
              key={x.text}
              type="button"
              aria-label={labels.question.replace("{n}", String(i + 1))}
              aria-current={i === current ? "step" : undefined}
              onClick={() => setCurrent(i)}
              className="quiz-step"
            >
              {i + 1}
            </button>
          ))}
        </div>
        <span className="font-mono text-[17px] font-medium" aria-live="polite">
          {labels.points.replace("{n}", String(score))}
        </span>
      </div>

      <h2 ref={heading} tabIndex={-1} className="quiz-question">
        {q.text}
      </h2>

      <div className="grid gap-5 md:grid-cols-2">
        {q.options.map((text, i) => {
          const result = !answered ? undefined : i === q.correct ? "right" : i === pick ? "mine" : "rest";
          return (
            // aria-disabled, not disabled: the answered button keeps keyboard focus
            <button key={text} type="button" className="quiz-option" data-result={result} aria-disabled={answered} onClick={() => answer(i)}>
              <span className={`quiz-key quiz-key-${i}`}>
                <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[18px]" fill="currentColor">
                  <path d={SHAPES[i]} />
                </svg>
                {LETTERS[i]}
              </span>
              <span className="min-w-0 flex-1">{text}</span>
              {result === "right" && (
                <svg viewBox="0 0 24 24" role="img" aria-label={labels.correct} className="size-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="3.5">
                  <path d="m4 13 5.5 5.5L20 6" />
                </svg>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex min-h-[210px] flex-wrap content-center items-center justify-between gap-x-10 gap-y-5 sm:min-h-[132px]">
        <p aria-live="polite" className={`m-0 max-w-[68ch] flex-[1_1_300px] text-[18px] leading-normal ${answered ? "" : "text-muted"}`}>
          {answered ? (
            <>
              <strong>{pick === q.correct ? labels.right : labels.wrong.replace("{a}", LETTERS[q.correct])}</strong> {q.why}
            </>
          ) : (
            labels.pick
          )}
        </p>
        {answered && (
          <button type="button" onClick={next} className="stamp-btn stamp-btn-accent">
            {last ? labels.again : labels.next}
          </button>
        )}
      </div>
    </section>
  );
}
