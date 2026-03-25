import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { MotionStyle } from "./types";
import React from "react";

export const useMotionStyles = (
    initial: MotionStyle,
    animate: MotionStyle,
    duration: number
) : React.CSSProperties => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const durationInFrames = duration * fps;

    const transforms: string[] = [];
    const styles: React.CSSProperties = {};

    Object.entries(animate).forEach(([key, value]) => {
        const from = initial[key] ?? 0;

        const v = interpolate(
            frame,
            [0, durationInFrames],
            [from, value]
        );

        // Handle transforms
        if (key === 'x') {
            transforms.push(`translateX(${v}px)`);
        } else if (key === 'y') {
            transforms.push(`translateY(${v}px)`);
        } else if (key === 'scale') {
            transforms.push(`scale(${v})`);
        } else {
            // Normal CSS Properties
            styles[key as keyof React.CSSProperties] = v;
        }
    });

    if (transforms.length > 0) {
        styles.transform = transforms.join(" ");
    }

    return styles;
}