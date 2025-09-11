//page.tsx

"use client"

import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import { Github, Linkedin, Mail, FileText } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import Link from "next/link"
import { SkillsSection } from "@/components/skills-section"
import { useTypewriter, Cursor } from "react-simple-typewriter"
import { useTheme } from "next-themes"
import { ParticlesBackground } from "@/components/ParticlesBackground"
import { ParallaxScroll, FloatingElement } from "@/components/ParallaxScroll"
import { AnimatedText, GlowingText } from "@/components/AnimatedText"
import { useScrollAnimation, fadeInUp, fadeInLeft, fadeInRight, staggerContainer, scaleIn, slideInFromBottom } from "@/hooks/useScrollAnimation"
import { useRef, useEffect } from "react"

export default function Home() {
  const { theme } = useTheme()
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: containerRef })

  // Parallax effects for hero section
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8])

  // Smooth scroll effect
  useEffect(() => {
    const handleSmoothScroll = (e: Event) => {
      e.preventDefault()
      const href = (e.target as HTMLAnchorElement).getAttribute('href')
      if (href?.startsWith('#')) {
        const element = document.querySelector(href)
        element?.scrollIntoView({ behavior: 'smooth' })
      }
    }

    const links = document.querySelectorAll('a[href^="#"]')
    links.forEach(link => link.addEventListener('click', handleSmoothScroll))

    return () => {
      links.forEach(link => link.removeEventListener('click', handleSmoothScroll))
    }
  }, [])

  const [text] = useTypewriter({
    words: ["<Software Engineer/>", "<Mobile App Developer/>", "<Web Developer/>"],
    loop: 0,
    typeSpeed: 70,
    deleteSpeed: 50,
    delaySpeed: 1000,
  })

  return (
    <div ref={containerRef} className="relative">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="container mx-auto px-4"
      >
        {/* Hero Section */}
        <section className="h-screen flex flex-col justify-center items-center relative overflow-hidden">
          <ParticlesBackground
            className="absolute inset-0"
            isDarkMode={theme === "dark"}
            fullScreen={{
              enable: false,
            }}
          />

          <motion.div
            style={{
              y: heroY,
              opacity: heroOpacity,
              scale: heroScale
            }}
            className="flex flex-col items-center text-center relative z-10"
          >
            <FloatingElement delay={0} amplitude={15} duration={4}>
              <motion.h1
                className="text-3xl md:text-4xl lg:text-6xl font-bold tracking-tight mb-4"
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 1,
                  delay: 0.2,
                  ease: [0.25, 0.46, 0.45, 0.94]
                }}
              >
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="inline-block"
                >
                  Hi, I'm{" "}
                  <motion.span
                    className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-400 inline-block"
                    style={{
                      textShadow: "0 0 12px rgba(59, 130, 246, 0.4), 0 0 24px rgba(59, 130, 246, 0.2)"
                    }}
                    whileHover={{
                      textShadow: [
                        "0 0 12px rgba(59, 130, 246, 0.4), 0 0 24px rgba(59, 130, 246, 0.2)",
                        "0 0 16px rgba(59, 130, 246, 0.6), 0 0 32px rgba(59, 130, 246, 0.3)",
                        "0 0 20px rgba(59, 130, 246, 0.7), 0 0 40px rgba(59, 130, 246, 0.4)"
                      ],
                      scale: 1.02,
                    }}
                    transition={{
                      duration: 0.3,
                      ease: "easeInOut",
                    }}
                  >
                    Mostafa
                  </motion.span>
                </motion.span>
              </motion.h1>
            </FloatingElement>

            {/* Enhanced typewriter with floating effect */}
            <FloatingElement delay={0.5} amplitude={10} duration={3}>
              <motion.div
                className="h-8 flex items-center justify-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                <motion.p
                  className="text-xl font-medium text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-400 dark:from-blue-400 dark:to-teal-300"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {text}
                  <Cursor cursorStyle="_" />
                </motion.p>
              </motion.div>
            </FloatingElement>

            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              whileHover={{ y: -5 }}
            >
              <Button asChild className="mt-8 relative overflow-hidden group">
                <Link
                  href="https://drive.google.com/file/d/1COFpTA7HHHeAfCetzHqmHqT7e-CQUPzN/view?usp=sharing"
                  target="_blank"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-blue-600 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={false}
                  />
                  <FileText className="mr-2 h-4 w-4 relative z-10" />
                  <span className="relative z-10">View Resume</span>
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </section>

        {/*  About Section  */}
        <section id="about" className="py-20 relative">
          <ParallaxScroll offset={30} speed={0.3}>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="grid gap-12 md:grid-cols-2 md:items-center"
            >
              <motion.div
                variants={fadeInLeft}
                className="relative aspect-square overflow-hidden rounded-full border-4 border-primary/10 group"
              >
                <motion.div
                  whileHover={{ scale: 1.05, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="relative w-full h-full"
                >
                  <Image
                    src="/instawexpanded.jpg"
                    alt="Mostafa"
                    fill
                    className="object-cover transition-all duration-500 group-hover:brightness-110"
                  />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-teal-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={false}
                  />
                </motion.div>
              </motion.div>

              <motion.div variants={fadeInRight}>
                <AnimatedText
                  text="About Me"
                  className="text-3xl font-bold mb-6"
                  delay={0.2}
                />
                <motion.p
                  className="mt-4 text-lg text-muted-foreground text-justify leading-relaxed"
                  variants={slideInFromBottom}
                >
                  I'm a 20-year-old software engineer based in Selangor, Malaysia.
                  Recently graduated with a bachelor's degree in Software Engineering from Asia Pacific University, specializing in mobile app development.
                </motion.p>

                <motion.div
                  className="mt-6 flex gap-4"
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <motion.div variants={scaleIn}>
                    <Button asChild className="group relative overflow-hidden">
                      <Link href="https://github.com/Developed-by-Mo" target="_blank">
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-gray-800 to-gray-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          initial={false}
                        />
                        <Github className="mr-2 h-4 w-4 relative z-10 group-hover:rotate-12 transition-transform duration-300 group-hover:text-white" />
                        <span className="relative z-10 group-hover:text-white transition-colors duration-300">GitHub</span>
                      </Link>
                    </Button>
                  </motion.div>

                  <motion.div variants={scaleIn}>
                    <Button asChild variant="outline" className="group relative overflow-hidden">
                      <Link href="https://www.linkedin.com/in/mostafaahmedma/" target="_blank">
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          initial={false}
                        />
                        <Linkedin className="mr-2 h-4 w-4 relative z-10 group-hover:scale-110 transition-transform duration-300" />
                        <span className="relative z-10 group-hover:text-white transition-colors duration-300">LinkedIn</span>
                      </Link>
                    </Button>
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>
          </ParallaxScroll>
        </section>

        {/* Skills Section */}
        <ParallaxScroll offset={40} speed={0.4}>
          <SkillsSection />
        </ParallaxScroll>

        {/* Projects Section */}
        <section id="projects" className="py-20 relative">
          <ParallaxScroll offset={25} speed={0.2}>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <motion.div variants={fadeInUp}>
                <AnimatedText
                  text="Projects"
                  className="mb-12 text-3xl font-bold text-center"
                  delay={0.1}
                />
              </motion.div>

              <motion.div
                className="grid gap-6 md:grid-cols-2"
                variants={staggerContainer}
              >
                <motion.div variants={scaleIn}>
                  <motion.div
                    whileHover={{
                      y: -10,
                      rotateX: 5,
                      scale: 1.02
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="h-full"
                  >
                    <Card className="h-full group relative overflow-hidden border-2 hover:border-blue-500/50 transition-all duration-300">
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-teal-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        initial={false}
                      />
                      <CardHeader className="relative z-10">
                        <motion.div
                          className="flex items-center space-x-4"
                          whileHover={{ x: 5 }}
                          transition={{ type: "spring", stiffness: 400 }}
                        >
                          <FloatingElement amplitude={5} duration={2}>
                            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center overflow-hidden">
                              <Image
                                src="/quickhire-logo.png?height=48&width=48"
                                width={29}
                                height={29}
                                alt="QuickHire Icon"
                                className="object-contain"
                              />
                            </div>
                          </FloatingElement>
                          <CardTitle className="group-hover:text-blue-500 transition-colors duration-300">QuickHire</CardTitle>
                        </motion.div>
                        <CardDescription>Mobile Job Marketplace App</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4 relative z-10">
                        <motion.div
                          className="mt-0 aspect-video w-full max-w-[300px] mx-auto overflow-hidden rounded-md"
                          whileHover={{ scale: 1.05 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <iframe
                            className="w-full h-full"
                            src="https://www.youtube.com/embed/YQsEUk28seg?si=E4sf2muq_Vi7xtDE"
                            title="QuickHire Showcase"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          ></iframe>
                        </motion.div>
                        <p className="text-muted-foreground">
                          A Flutter mobile app that connects job seekers and employers in Malaysia with location-based job search,
                          real-time applications, and in-app messaging powered by Firebase.
                        </p>
                      </CardContent>
                      <CardFooter className="flex items-center gap-4 relative z-10">
                        <Button asChild variant="outline" className="group/btn">
                          <Link href="https://github.com/Developed-by-Mo/QuickHire" target="_blank">
                            <Github className="mr-2 h-4 w-4 group-hover/btn:rotate-12 transition-transform duration-300" />
                            View on GitHub
                          </Link>
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                </motion.div>

                <motion.div variants={scaleIn}>
                  <motion.div
                    whileHover={{
                      y: -10,
                      rotateX: 5,
                      scale: 1.02
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="h-full"
                  >
                    <Card className="h-full group relative overflow-hidden border-2 hover:border-blue-500/50 transition-all duration-300">
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-teal-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        initial={false}
                      />
                      <CardHeader className="relative z-10">
                        <motion.div
                          className="flex items-center space-x-4"
                          whileHover={{ x: 5 }}
                          transition={{ type: "spring", stiffness: 400 }}
                        >
                          <FloatingElement amplitude={5} duration={2.5} delay={0.5}>
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-500 to-yellow-400 flex items-center justify-center">
                              <Image
                                src="/compass-logo.png?height=48&width=48"
                                width={48}
                                height={48}
                                alt="Compass for Dota 2 Icon"
                                className="rounded-full"
                              />
                            </div>
                          </FloatingElement>
                          <CardTitle className="group-hover:text-blue-500 transition-colors duration-300">Compass for Dota 2</CardTitle>
                        </motion.div>
                        <CardDescription>Mobile Statistics App</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4 relative z-10">
                        <motion.div
                          className="mt-0 aspect-video w-full max-w-[300px] mx-auto overflow-hidden rounded-md"
                          whileHover={{ scale: 1.05 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <iframe
                            className="w-full h-full"
                            src="https://www.youtube.com/embed/4ChXWF5jBP0"
                            title="Compass for Dota 2 Showcase"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          ></iframe>
                        </motion.div>
                        <p className="text-muted-foreground">
                          A Flutter mobile app that allows users to track accurate up-to-date statistics for Dota 2 using STRATZ
                          and OpenDota APIs.
                        </p>
                      </CardContent>
                      <CardFooter className="flex items-center gap-4 relative z-10">
                        <Button asChild variant="outline" className="group/btn">
                          <Link href="https://github.com/Developed-by-Mo/Compass" target="_blank">
                            <Github className="mr-2 h-4 w-4 group-hover/btn:rotate-12 transition-transform duration-300" />
                            View on GitHub
                          </Link>
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                </motion.div>

                <motion.div variants={scaleIn}>
                  <motion.div
                    whileHover={{
                      y: -10,
                      rotateX: 5,
                      scale: 1.02
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="h-full"
                  >
                    <Card className="h-full group relative overflow-hidden border-2 hover:border-blue-500/50 transition-all duration-300">
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-teal-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        initial={false}
                      />
                      <CardHeader className="relative z-10">
                        <motion.div
                          className="flex items-center space-x-4"
                          whileHover={{ x: 5 }}
                          transition={{ type: "spring", stiffness: 400 }}
                        >
                          <FloatingElement amplitude={5} duration={3} delay={1}>
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-teal-400 flex items-center justify-center">
                              <Image
                                src="/Generalms.png?height=48&width=48"
                                width={48}
                                height={48}
                                alt="GenerAlms Icon"
                                className="rounded-full"
                              />
                            </div>
                          </FloatingElement>
                          <CardTitle className="group-hover:text-blue-500 transition-colors duration-300">GenerAlms (Deprecated)</CardTitle>
                        </motion.div>
                        <CardDescription>Mobile Donation Platform App</CardDescription>
                      </CardHeader>
                      <CardContent className="relative z-10">
                        <p className="text-muted-foreground">
                          A mobile app donation platform/marketplace that connects donors and recipients powered by Flutter and
                          Firebase.
                        </p>
                      </CardContent>
                      <CardFooter className="relative z-10">
                        <Button asChild variant="outline" className="group/btn">
                          <Link href="https://github.com/Developed-by-Mo/GenerAlms" target="_blank">
                            <Github className="mr-2 h-4 w-4 group-hover/btn:rotate-12 transition-transform duration-300" />
                            View on GitHub
                          </Link>
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>
          </ParallaxScroll>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-20">
          <ParallaxScroll offset={35} speed={0.3}>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <motion.div variants={fadeInUp}>
                <AnimatedText
                  text="Experience"
                  className="mb-12 text-3xl font-bold text-center"
                  delay={0.1}
                />
              </motion.div>

              <motion.div className="space-y-6" variants={staggerContainer}>
                <motion.div variants={slideInFromBottom}>
                  <motion.div
                    whileHover={{
                      scale: 1.02,
                      y: -5
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  >
                    <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-500/30">
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-teal-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"
                        initial={false}
                      />
                      <CardHeader className="relative z-10">
                        <motion.div
                          whileHover={{ x: 5 }}
                          transition={{ type: "spring", stiffness: 400 }}
                        >
                          <CardTitle className="group-hover:text-blue-500 transition-colors duration-300 leading-relaxed">
                            <span className="block sm:inline">Organizing Committee</span>
                            <span className="block sm:inline sm:ml-1">(Industry Outreach & Floor Management)</span>
                          </CardTitle>
                          <CardDescription>Asia Pacific University of Technology and Innovation (APU / APIIT) • Mar 2025 - May 2025</CardDescription>
                        </motion.div>
                      </CardHeader>
                      <CardContent className="relative z-10">
                        <p className="text-muted-foreground">
                          Managed industry outreach with Malaysian and Indonesian companies while overseeing booth arrangements and floor operations to ensure seamless event execution.
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                </motion.div>

                <motion.div variants={slideInFromBottom}>
                  <motion.div
                    whileHover={{
                      scale: 1.02,
                      y: -5
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  >
                    <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-500/30">
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-teal-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"
                        initial={false}
                      />
                      <CardHeader className="relative z-10">
                        <motion.div
                          whileHover={{ x: 5 }}
                          transition={{ type: "spring", stiffness: 400 }}
                        >
                          <CardTitle className="group-hover:text-blue-500 transition-colors duration-300">Software Engineer Intern</CardTitle>
                          <CardDescription>Alva Productions • Jul 2024 - Nov 2024</CardDescription>
                        </motion.div>
                      </CardHeader>
                      <CardContent className="relative z-10">
                        <p className="text-muted-foreground">
                          Worked as a Software Engineer Intern in the App Department developing and maintaining Android & iOS
                          mobile applications using Flutter, Dart and Swift.
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                </motion.div>

                <motion.div variants={slideInFromBottom}>
                  <motion.div
                    whileHover={{
                      scale: 1.02,
                      y: -5
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  >
                    <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-500/30">
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-teal-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"
                        initial={false}
                      />
                      <CardHeader className="relative z-10">
                        <motion.div
                          whileHover={{ x: 5 }}
                          transition={{ type: "spring", stiffness: 400 }}
                        >
                          <CardTitle className="group-hover:text-blue-500 transition-colors duration-300">3D Artist/Graphics Designer</CardTitle>
                          <CardDescription>Fiverr • Sep 2020 - Oct 2022</CardDescription>
                        </motion.div>
                      </CardHeader>
                      <CardContent className="relative z-10">
                        <p className="text-muted-foreground">
                          Freelance work creating 3D art and graphic designs for various clients worldwide using Blender, Adobe
                          Photoshop, and Cinema4D.
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>
          </ParallaxScroll>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20">
          <ParallaxScroll offset={20} speed={0.2}>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-center"
            >
              <motion.div variants={fadeInUp}>
                <AnimatedText
                  text="Get in Touch"
                  className="text-3xl font-bold mb-6"
                  delay={0.1}
                />
              </motion.div>

              <motion.p
                className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto"
                variants={slideInFromBottom}
              >
                Feel free to reach out for collaborations or just a friendly hello
              </motion.p>

              <motion.div variants={scaleIn}>
                <GlowingText glowColor="rgba(59, 130, 246, 0.4)">
                  <p className="mt-6 text-xl font-semibold text-blue-500 dark:text-blue-400">
                    mostafasalama.my@gmail.com
                  </p>
                </GlowingText>
              </motion.div>

              <motion.div variants={slideInFromBottom}>
                <motion.div
                  whileHover={{ scale: 1.05, y: -2 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                  <Button asChild className="mt-8 group relative overflow-hidden">
                    <Link href="mailto:mostafasalama.my@gmail.com">
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-blue-600 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        initial={false}
                      />
                      <Mail className="mr-2 h-4 w-4 relative z-10 group-hover:rotate-12 transition-transform duration-300" />
                      <span className="relative z-10">Email Me</span>
                    </Link>
                  </Button>
                </motion.div>
              </motion.div>
            </motion.div>
          </ParallaxScroll>
        </section>

        {/* Footer */}
        <motion.footer
          className="border-t py-6 text-center text-sm text-muted-foreground"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.p
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            © 2025 Mostafa. All rights reserved.
          </motion.p>
        </motion.footer>
      </motion.div>
    </div>
  )
}
