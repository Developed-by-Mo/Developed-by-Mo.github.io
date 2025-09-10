// skills-section.tsx

"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faFlutter,
  faJava,
  faHtml5,
  faCss3Alt,
  faJs,
  faCuttlefish // for C#
} from '@fortawesome/free-brands-svg-icons'
import {
  faCode, // for Dart
  faUsers,
  faUserGroup,
  faComments,
  faLightbulb,
  faCompass,
  faClock
} from '@fortawesome/free-solid-svg-icons'
import { AnimatedText } from "./AnimatedText"

const technologies = [
  { name: "Flutter", icon: <FontAwesomeIcon icon={faFlutter} className="w-4 h-4 mr-2" />, color: "text-blue-500" },
  { name: "Dart", icon: <FontAwesomeIcon icon={faCode} className="w-4 h-4 mr-2" />, color: "text-blue-600" },
  { name: "Java", icon: <FontAwesomeIcon icon={faJava} className="w-4 h-4 mr-2" />, color: "text-red-500" },
  { name: "HTML", icon: <FontAwesomeIcon icon={faHtml5} className="w-4 h-4 mr-2" />, color: "text-orange-500" },
  { name: "CSS", icon: <FontAwesomeIcon icon={faCss3Alt} className="w-4 h-4 mr-2" />, color: "text-blue-500" },
  { name: "JavaScript", icon: <FontAwesomeIcon icon={faJs} className="w-4 h-4 mr-2" />, color: "text-yellow-500" },
]

const softSkills = [
  { name: "Leadership", icon: <FontAwesomeIcon icon={faUsers} className="w-4 h-4 mr-2" />, color: "text-purple-500" },
  { name: "Teamwork", icon: <FontAwesomeIcon icon={faUserGroup} className="w-4 h-4 mr-2" />, color: "text-green-500" },
  { name: "Clear Communication", icon: <FontAwesomeIcon icon={faComments} className="w-4 h-4 mr-2" />, color: "text-blue-500" },
  { name: "Problem Solving", icon: <FontAwesomeIcon icon={faLightbulb} className="w-4 h-4 mr-2" />, color: "text-yellow-500" },
  { name: "Adaptability", icon: <FontAwesomeIcon icon={faCompass} className="w-4 h-4 mr-2" />, color: "text-teal-500" },
  { name: "Time Management", icon: <FontAwesomeIcon icon={faClock} className="w-4 h-4 mr-2" />, color: "text-indigo-500" }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
}

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 50,
    scale: 0.9
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
      duration: 0.6
    }
  }
}

const itemVariants = {
  hidden: {
    opacity: 0,
    x: -20,
    scale: 0.8
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 25
    }
  }
}

export function SkillsSection() {
  return (
    <section id="skills" className="py-20">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div variants={cardVariants}>
          <AnimatedText
            text="Skills"
            className="mb-12 text-3xl font-bold text-center"
            delay={0.1}
          />
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          <motion.div variants={cardVariants}>
            <motion.div
              whileHover={{
                scale: 1.02,
                y: -5,
                rotateX: 2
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
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <CardTitle className="group-hover:text-blue-500 transition-colors duration-300">
                      Technologies
                    </CardTitle>
                  </motion.div>
                </CardHeader>
                <CardContent className="relative z-10">
                  <motion.ul
                    className="grid grid-cols-2 gap-3"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    {technologies.map((tech, index) => (
                      <motion.li
                        key={index}
                        className="flex items-center group/item"
                        variants={itemVariants}
                        whileHover={{
                          scale: 1.05,
                          x: 5
                        }}
                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                      >
                        <motion.span
                          className={`${tech.color} group-hover/item:scale-110 transition-all duration-300`}
                          whileHover={{ rotate: 10 }}
                        >
                          {tech.icon}
                        </motion.span>
                        <span className="group-hover/item:text-blue-500 transition-colors duration-300">
                          {tech.name}
                        </span>
                      </motion.li>
                    ))}
                  </motion.ul>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          <motion.div variants={cardVariants}>
            <motion.div
              whileHover={{
                scale: 1.02,
                y: -5,
                rotateX: 2
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="h-full"
            >
              <Card className="h-full group relative overflow-hidden border-2 hover:border-purple-500/50 transition-all duration-300">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={false}
                />
                <CardHeader className="relative z-10">
                  <motion.div
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <CardTitle className="group-hover:text-purple-500 transition-colors duration-300">
                      Soft Skills
                    </CardTitle>
                  </motion.div>
                </CardHeader>
                <CardContent className="relative z-10">
                  <motion.ul
                    className="grid grid-cols-2 gap-3"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    {softSkills.map((skill, index) => (
                      <motion.li
                        key={index}
                        className="flex items-center group/item"
                        variants={itemVariants}
                        whileHover={{
                          scale: 1.05,
                          x: 5
                        }}
                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                      >
                        <motion.span
                          className={`${skill.color} group-hover/item:scale-110 transition-all duration-300`}
                          whileHover={{ rotate: 10 }}
                        >
                          {skill.icon}
                        </motion.span>
                        <span className="group-hover/item:text-purple-500 transition-colors duration-300">
                          {skill.name}
                        </span>
                      </motion.li>
                    ))}
                  </motion.ul>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}