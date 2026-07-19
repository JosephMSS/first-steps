"use client";
import { useState } from "react";

export function useCounter(initialValue: number = 0) {
    const [count, setCount] = useState(initialValue);

    const increment = () => {
        setCount(amount => amount + 1);
    }

    const decrement = () => {
        setCount(amount => amount - 1);
    }

    const reset = () => {
        setCount(initialValue);
    }

    return { count, increment, decrement, reset };
}