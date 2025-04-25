//page.tsx

"use client"

import { motion } from "framer-motion"
import { Github, Linkedin, Mail, FileText } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import Link from "next/link"
import { SkillsSection } from "@/components/skills-section"
import { useTypewriter, Cursor } from "react-simple-typewriter"
import { useTheme } from "next-themes"
import { ParticlesBackground } from "@/components/ParticlesBackground"

export default function Home() {
  const { theme } = useTheme()

  const [text] = useTypewriter({
    words: ["<Software Engineer/>", "<Mobile App Developer/>", "<Web Developer/>"],
    loop: 0,
    typeSpeed: 70,
    deleteSpeed: 50,
    delaySpeed: 1000,
  })

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="container mx-auto px-4"
    >
      {/* Hero Section */}
      <section className="h-screen flex flex-col justify-center items-center relative">
        <ParticlesBackground
          className="absolute inset-0"
          isDarkMode={theme === "dark"}
          fullScreen={{
            enable: false,
          }}
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col items-center text-center relative z-10"
        >
          <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold tracking-tight mb-4">
            Hi, I'm{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-400">Mostafa</span>
          </h1>
          {/* Updated typewriter with themed styling */}
          <div className="h-8 flex items-center justify-center">
            <p className="text-xl font-medium text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-400 dark:from-blue-400 dark:to-teal-300">
              {text}
              <Cursor cursorStyle="_" />
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Button asChild className="mt-8">
              <Link
                href="https://drive.google.com/file/d/1L0Cnu56oIlpFMJRB9JTJWNdoRAVQPL_a/view?usp=sharing"
                target="_blank"
              >
                <FileText className="mr-2 h-4 w-4" />
                View Resume
              </Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/*  About Section  */}
      <section id="about" className="py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="grid gap-12 md:grid-cols-2 md:items-center"
        >
          <div className="relative aspect-square overflow-hidden rounded-full border-4 border-primary/10">
            <Image src="/instawexpanded.jpg" alt="Mostafa" fill className="object-cover" />
          </div>
          <div>
            <h2 className="text-3xl font-bold">About Me</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              I'm a 20-year-old software engineer based in Selangor, Malaysia. Currently pursuing my final year in a
              bachelor's degree at Asia Pacific University, I specialize in mobile app development using Flutter.
            </p>
            <div className="mt-6 flex gap-4">
              <Button asChild>
                <Link href="https://github.com/Developed-by-Mo" target="_blank">
                  <Github className="mr-2 h-4 w-4" />
                  GitHub
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="https://www.linkedin.com/in/mostafaahmedma/" target="_blank">
                  <Linkedin className="mr-2 h-4 w-4" />
                  LinkedIn
                </Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Skills Section */}
      <SkillsSection />

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <h2 className="mb-12 text-3xl font-bold">Projects</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Card>
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-500 to-yellow-400 flex items-center justify-center">
                    <Image
                      src="/compass-logo.png?height=48&width=48"
                      width={48}
                      height={48}
                      alt="Compass for Dota 2 Icon"
                      className="rounded-full"
                    />
                  </div>
                  <CardTitle>Compass for Dota 2</CardTitle>
                </div>
                <CardDescription>Mobile Statistics App</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="mt-0 aspect-video w-full max-w-[300px] mx-auto overflow-hidden rounded-md">
                  <iframe
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/4ChXWF5jBP0"
                    title="Compass for Dota 2 Showcase"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
                <p className="text-muted-foreground">
                  A Flutter mobile app that allows users to track accurate up-to-date statistics for Dota 2 using STRATZ
                  and OpenDota APIs.
                </p>
              </CardContent>
              <CardFooter className="flex items-center gap-4">
                <Button asChild variant="outline">
                  <Link href="https://github.com/Developed-by-Mo/Compass" target="_blank">
                    <Github className="mr-2 h-4 w-4" />
                    View on GitHub
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <Card>
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-teal-400 flex items-center justify-center">
                    <Image
                      src="/Generalms.png?height=48&width=48"
                      width={48}
                      height={48}
                      alt="GenerAlms Icon"
                      className="rounded-full"
                    />
                  </div>
                  <CardTitle>GenerAlms (Deprecated)</CardTitle>
                </div>
                <CardDescription>Mobile Donation Platform App</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  A mobile app donation platform/marketplace that connects donors and recipients powered by Flutter and
                  Firebase.
                </p>
              </CardContent>
              <CardFooter>
                <Button asChild variant="outline">
                  <Link href="https://github.com/Developed-by-Mo/GenerAlms" target="_blank">
                    <Github className="mr-2 h-4 w-4" />
                    View on GitHub
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20">
        <h2 className="mb-12 text-3xl font-bold">Experience</h2>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Software Engineer Intern</CardTitle>
              <CardDescription>Alva Productions • Jul 2024 - Nov 2024</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Worked as a Software Engineer Intern in the App Department developing and maintaining Android & iOS
                mobile applications using Flutter, Dart and Swift.
              </p>
            </CardContent>
          </Card>
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>3D Artist/Graphics Designer</CardTitle>
              <CardDescription>Fiverr • Sep 2020 - Oct 2022</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Freelance work creating 3D art and graphic designs for various clients worldwide using Blender, Adobe
                Photoshop, and Cinema4D.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold">Get in Touch</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Feel free to reach out for collaborations or just a friendly hello
          </p>
          <p className="mt-2 text-xl font-semibold text-blue-500 dark:text-blue-400">mostafasalama.my@gmail.com</p>
          <Button asChild className="mt-6">
            <Link href="mailto:mostafabusiness61104@gmail.com">
              <Mail className="mr-2 h-4 w-4" />
              Email Me
            </Link>
          </Button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        <p>© 2024 Mostafa. All rights reserved.</p>
      </footer>
    </motion.div>
  )
}
