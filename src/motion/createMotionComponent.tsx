import React, { JSX } from "react";
import { MotionProps } from "./types";
import { useMotionStyles } from "./useMotionStyle";

export const createMotionComponent = (
    Tag: keyof JSX.IntrinsicElements
) => {
    return ({
        initial = {},
        animate = {},
        transition,
        style,
        children,
        ...rest
    }: MotionProps & React.HTMLAttributes<any>) => {
        const motionStyle = useMotionStyles(
            initial,
            animate,
            transition?.duration ?? 1
        );

        return (
            <Tag
                {...rest}
                style={{
                    ...style,
                    ...motionStyle,
                }}
            >
                {children}
            </Tag>
        );
    };
};