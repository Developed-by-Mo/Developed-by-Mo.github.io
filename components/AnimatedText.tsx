"use client"

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface AnimatedTextProps {
    text: string
    className?: string
    delay?: number
    duration?: number
}

export const AnimatedText = ({
    text,
    className = "",
    delay = 0,
    duration = 0.05
}: AnimatedTextProps) => {
    const words = text.split(' ')

    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: duration, delayChildren: delay * i },
        }),
    }

    const child = {
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            },
        },
        hidden: {
            opacity: 0,
            y: 20,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            },
        },
    }

    return (
        <motion.div
            style={{ overflow: "hidden", display: "flex", flexWrap: "wrap" }}
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className={className}
        >
            {words.map((word, index) => (
                <motion.span
                    variants={child}
                    style={{ marginRight: "5px" }}
                    key={index}
                >
                    {word}
                </motion.span>
            ))}
        </motion.div>
    )
}

interface GlowingTextProps {
    children: ReactNode
    className?: string
    glowColor?: string
}

export const GlowingText = ({
    children,
    className = "",
    glowColor = "rgba(59, 130, 246, 0.5)"
}: GlowingTextProps) => {
    return (
        <motion.div
            className={className}
            whileHover={{
                textShadow: [
                    `0 0 8px ${glowColor}`,
                    `0 0 16px ${glowColor}`,
                    `0 0 24px ${glowColor}`,
                ],
                scale: 1.02,
            }}
            transition={{
                duration: 0.3,
                ease: "easeInOut",
            }}
        >
            {children}
        </motion.div>
    )
}

interface CountUpProps {
    end: number
    duration?: number
    className?: string
    suffix?: string
    prefix?: string
}

export const CountUp = ({
    end,
    duration = 2,
    className = "",
    suffix = "",
    prefix = ""
}: CountUpProps) => {
    return (
        <motion.span
            className={className}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                    duration,
                    ease: "easeOut",
                }}
                onUpdate={(latest) => {
                    if (typeof latest === 'number') {
                        const current = Math.round(latest * end)
                        const element = document.getElementById(`count-${end}`)
                        if (element) {
                            element.textContent = `${prefix}${current}${suffix}`
                        }
                    }
                }}
            >
                <span id={`count-${end}`}>{prefix}0{suffix}</span>
            </motion.span>
        </motion.span>
    )
}
