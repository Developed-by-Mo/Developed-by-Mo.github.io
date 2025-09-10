"use client"

import { motion, useScroll, useSpring } from 'framer-motion'

export const ScrollProgress = () => {
    const { scrollYProgress } = useScroll()
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    })

    return (
        <motion.div
            className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-teal-400 transform-gpu z-50"
            style={{ scaleX, transformOrigin: "0%" }}
        />
    )
}

export const CircularScrollProgress = () => {
    const { scrollYProgress } = useScroll()
    const pathLength = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    })

    return (
        <motion.div
            className="fixed bottom-8 right-8 z-50"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 }}
        >
            <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 100 100">
                <circle
                    cx="50"
                    cy="50"
                    r="45"
                    pathLength="1"
                    className="stroke-muted-foreground/20 fill-none"
                    strokeWidth="8"
                />
                <motion.circle
                    cx="50"
                    cy="50"
                    r="45"
                    pathLength="1"
                    className="stroke-blue-500 fill-none"
                    strokeWidth="8"
                    style={{ pathLength }}
                    strokeLinecap="round"
                />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                    className="text-xs font-bold text-blue-500"
                    style={{
                        opacity: useSpring(scrollYProgress, { stiffness: 100, damping: 30 })
                    }}
                >
                    <motion.span>
                        {Math.round(scrollYProgress.get() * 100)}%
                    </motion.span>
                </motion.div>
            </div>
        </motion.div>
    )
}
