import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { MotionValueR } from "./useMotionValue";

export const useComputedValue = (mv: MotionValueR) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    let value = mv.initial;

    if(mv.animation) {
        const { to, duration } = mv.animation;
        
        const durationInFrames = duration * fps;

        value = interpolate(
            frame,
            [0, durationInFrames],
            [mv.initial, to]
        );
    }

    (mv as any)._computed = value;

    return value;
};