import { JSX } from "react";
import { createMotionComponent } from "./createMotionComponent";

export const motion = new Proxy(
    {},
    {
        get: (_, tag: string) => {
            return createMotionComponent(
                tag as keyof JSX.IntrinsicElements
            );
        },
    }
);
