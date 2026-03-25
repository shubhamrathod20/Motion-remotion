import { motion } from "./motion";
import { useEffect } from "react";
import { animate } from "./motion/animate";
import { useMotionValue } from "./motion/useMotionValue";
import { useTransform } from "./motion/useTransform";
import { useComputedValue } from "./motion/useComputedValue";
import { AbsoluteFill } from "remotion";

const text = {
  fontSize: 64,
  color: "#8df0cc",
}

export const MyComposition: React.FC = () => {
  const count = useMotionValue(0);

  useEffect(() => {
    animate(count, 100, { duration: 5 });
  }, []);

  useComputedValue(count);

  const rounded = useTransform(() => Math.round(count.get()));

  return (
    <AbsoluteFill style={{backgroundColor: "black"}}>
      <div style={{ flex: 1, justifyContent: "center", alignItems: "center", display: "flex"}}>
        <motion.pre style={text}>{rounded}</motion.pre>
      </div>
    </AbsoluteFill>
  );
};
