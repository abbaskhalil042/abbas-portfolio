"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { useState } from "react";
import { DURATION, EASE_OUT } from "./ease";

type Props = HTMLMotionProps<"div"> & {
  delay?: number;
  y?: number;
};

/**
 * Quiet fade-and-rise for supporting content as it enters the viewport.
 * If keyboard focus lands inside before it has revealed (tabbing can jump
 * ahead of the scroll), it reveals immediately so focus is never invisible.
 */
export function Reveal({ delay = 0, y = 24, children, onFocusCapture, ...rest }: Props) {
  const [forced, setForced] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      animate={forced ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={forced ? { duration: 0.2 } : { duration: DURATION.base, ease: EASE_OUT, delay }}
      onFocusCapture={(e) => {
        setForced(true);
        onFocusCapture?.(e);
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
