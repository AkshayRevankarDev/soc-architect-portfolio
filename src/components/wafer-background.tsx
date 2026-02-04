"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export const WaferBackground = () => {
    return (
        <div className="fixed inset-0 z-[-1] overflow-hidden bg-slate-950 pointer-events-none">
            {/* Grid Pattern mimicking wafer dies */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `linear-gradient(#94a3b8 1px, transparent 1px), linear-gradient(90deg, #94a3b8 1px, transparent 1px)`,
                    backgroundSize: '40px 40px',
                }}
            />

            {/* Radial Gradient for "Sheen" */}
            <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-transparent to-slate-900/50" />

            {/* Animated Circuits / Signals */}
            {/* We can use a few motion divs moving along the grid lines */}
            <CircuitSignal delay={0} duration={8} x="10%" y="20%" horizontal />
            <CircuitSignal delay={2} duration={12} x="80%" y="60%" />
            <CircuitSignal delay={5} duration={10} x="30%" y="90%" horizontal />
            <CircuitSignal delay={1} duration={15} x="90%" y="10%" />
        </div>
    );
};

const CircuitSignal = ({ delay, duration, x, y, horizontal }: { delay: number, duration: number, x: string, y: string, horizontal?: boolean }) => {
    return (
        <motion.div
            initial={{ opacity: 0, left: x, top: y }}
            animate={{
                opacity: [0, 1, 0],
                left: horizontal ? [x, `calc(${x} + 200px)`] : x,
                top: horizontal ? y : [y, `calc(${y} + 200px)`]
            }}
            transition={{
                duration: duration,
                repeat: Infinity,
                ease: "linear",
                delay: delay
            }}
            className={`absolute bg-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.5)] ${horizontal ? 'h-[1px] w-[50px]' : 'w-[1px] h-[50px]'}`}
        />
    );
};
