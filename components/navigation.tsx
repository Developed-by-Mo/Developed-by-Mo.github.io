"use client"

import { Moon, Sun } from 'lucide-react'
import { useTheme } from "next-themes"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export function Navigation() {
  const { setTheme, theme } = useTheme()

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  // Animation variants for nav items
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  }

  const item = {
    hidden: { opacity: 0, y: -20 },
    show: { opacity: 1, y: 0 }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center justify-between px-4 md:px-6 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link href="/" className="flex items-center space-x-2">
            <Image 
              src="/signature2.png" 
              alt="Mostafa" 
              width={240} 
              height={80} 
              className="dark:invert w-[180px] md:w-[240px]"
            />
          </Link>
        </motion.div>
        <nav className="flex items-center">
          {/* Desktop navigation */}
          <motion.div 
            className="hidden md:flex space-x-1"
            variants={container}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={item}>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => scrollToSection('about')}
              >
                About
              </Button>
            </motion.div>
            <motion.div variants={item}>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => scrollToSection('skills')}
              >
                Skills
              </Button>
            </motion.div>
            <motion.div variants={item}>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => scrollToSection('projects')}
              >
                Projects
              </Button>
            </motion.div>
            <motion.div variants={item}>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => scrollToSection('experience')}
              >
                Experience
              </Button>
            </motion.div>
            <motion.div variants={item}>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => scrollToSection('contact')}
              >
                Contact
              </Button>
            </motion.div>
          </motion.div>
          {/* Mobile menu button */}
          <motion.div 
            className="md:hidden"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Button
              variant="ghost"
              size="sm"
              className="px-2"
              onClick={() => {
                const menu = document.getElementById('mobile-menu')
                menu?.classList.toggle('hidden')
              }}
            >
              ☰
            </Button>
          </motion.div>
          {/* Theme toggle button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
          >
            <Button
              variant="ghost"
              size="icon"
              aria-label="Toggle theme"
              className="ml-2"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              <Sun className="h-[1.5rem] w-[1.3rem] dark:hidden" />
              <Moon className="hidden h-5 w-5 dark:block" />
            </Button>
          </motion.div>
        </nav>
      </div>
      {/* Mobile menu dropdown */}
      <div id="mobile-menu" className="hidden md:hidden border-t bg-background">
        <motion.div 
          className="flex flex-col p-4 space-y-2"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {['about', 'skills', 'projects', 'experience', 'contact'].map((section) => (
            <motion.div key={section} variants={item}>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  scrollToSection(section)
                  document.getElementById('mobile-menu')?.classList.add('hidden')
                }}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </Button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </header>
  )
}