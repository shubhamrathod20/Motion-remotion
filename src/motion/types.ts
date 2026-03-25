export type MotionStyle = Record<string, number>;

export type MotionProps = {
    initial?: MotionStyle;
    animate?: MotionStyle;
    transition?: {
        duration?: number,
    };
    style?: React.CSSProperties;
    childrean?: React.ReactNode;
}