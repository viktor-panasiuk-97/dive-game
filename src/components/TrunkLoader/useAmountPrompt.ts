import { useState } from 'react';

import type { DraggedItem } from './useItemDrag';

type AmountPrompt = DraggedItem & {
  amount: number;
  max: number;
};

type UseAmountPromptProps = {
  movableCount: (dragged: DraggedItem) => number;
  move: (dragged: DraggedItem, count: number) => void;
};

/** Asks how many of the dropped items to move, when more than one can be. */
export function useAmountPrompt({ movableCount, move }: UseAmountPromptProps) {
  const [prompt, setPrompt] = useState<AmountPrompt | null>(null);

  return {
    prompt,
    drop: (dragged: DraggedItem) => {
      const max = movableCount(dragged);

      if (max > 1) setPrompt({ ...dragged, amount: max, max });
      else if (max === 1) move(dragged, 1);
    },
    changeAmount: (amount: number) => setPrompt((current) => current && { ...current, amount }),
    confirm: () => {
      if (prompt) move(prompt, prompt.amount);
      setPrompt(null);
    },
    cancel: () => setPrompt(null),
  };
}
