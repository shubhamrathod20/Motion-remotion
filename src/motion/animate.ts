import { MotionValueR } from "./useMotionValue";

export const animate = (
    motionValue: MotionValueR,
    to: number,
    options: { duration: number }
) => {
    motionValue.animation = {
        to,
        duration: options.duration,
    };

    return {
        stop: () => {},
    };
};
