"use client";
import { Button } from "@/components/ui/button";
import { MinusIcon, PlusIcon, TrashIcon } from "@phosphor-icons/react";
import { useCounter } from "./use-counter";

export function CartCounter({ value = 0 }: { value?: number }) {
  const { count, increment, decrement, reset } = useCounter(value);
  return (
    <>
      <span className="text-9xl text-gray-500">{count}</span>
      <div className="flex flex-row gap-2">
        <Button variant="outline" onClick={increment}>
          <PlusIcon />
        </Button>
        <Button variant="outline" onClick={decrement}>
          <MinusIcon />
        </Button>
        <Button variant="outline" onClick={reset}>
          <TrashIcon />
        </Button>
      </div>
    </>
  );
}
