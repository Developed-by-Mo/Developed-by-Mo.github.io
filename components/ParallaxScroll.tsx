"use client"

import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { ReactNode, useRef } from 'react'

interface ParallaxScrollProps {
    children: ReactNode
    offset?: number
    className?: string
    speed?: number
}

export const ParallaxScroll = ({
    children,
    offset = 50,
    className = "",
    speed = 0.5
}: ParallaxScrollProps) => {
    const ref = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    })

    const y = useTransform(scrollYProgress, [0, 1], [offset, -offset * speed])
    const smoothY = useSpring(y, { stiffness: 100, damping: 30, restDelta: 0.001 })

    return (
        <motion.div
            ref={ref}
            style={{ y: smoothY }}
            className={className}
        >
            {children}
        </motion.div>
    )
}

interface FloatingElementProps {
    children: ReactNode
    delay?: number
    amplitude?: number
    duration?: number
    className?: string
}

export const FloatingElement = ({
    children,
    delay = 0,
    amplitude = 20,
    duration = 3,
    className = ""
}: FloatingElementProps) => {
    return (
        <motion.div
            className={className}
            animate={{
                y: [0, -amplitude, 0],
                rotate: [0, 1, -1, 0],
            }}
            transition={{
                duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay,
            }}
        >
            {children}
        </motion.div>
    )
}
