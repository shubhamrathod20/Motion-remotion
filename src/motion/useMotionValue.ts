import { useRef } from "react";

export type MotionValueR = {
    initial: number;
    animation?: {
        to: number;
        duration: number;
    };
    get: () => number;
};

export const useMotionValue = (initial: number): MotionValueR => {
    const ref = useRef<MotionValueR | null>(null);

    if (!ref.current) {
        ref.current = {
            initial,
            animation: undefined,
            get: () => {
                return ref.current!._computed ?? initial;
            },
            _computed: initial,
        } as any;
    }

    return ref.current;
};
