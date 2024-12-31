// skills-section.tsx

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

const technologies = [
  { name: "Flutter", icon: <FontAwesomeIcon icon={faFlutter} className="w-4 h-4 mr-2" /> },
  { name: "Dart", icon: <FontAwesomeIcon icon={faCode} className="w-4 h-4 mr-2" /> },
  { name: "Java", icon: <FontAwesomeIcon icon={faJava} className="w-4 h-4 mr-2" /> },
  { name: "HTML", icon: <FontAwesomeIcon icon={faHtml5} className="w-4 h-4 mr-2" /> },
  { name: "CSS", icon: <FontAwesomeIcon icon={faCss3Alt} className="w-4 h-4 mr-2" /> },
  { name: "JavaScript", icon: <FontAwesomeIcon icon={faJs} className="w-4 h-4 mr-2" /> },
  { name: "C#", icon: <FontAwesomeIcon icon={faCuttlefish} className="w-4 h-4 mr-2" /> }
]

const softSkills = [
  { name: "Leadership", icon: <FontAwesomeIcon icon={faUsers} className="w-4 h-4 mr-2" /> },
  { name: "Teamwork", icon: <FontAwesomeIcon icon={faUserGroup} className="w-4 h-4 mr-2" /> },
  { name: "Clear Communication", icon: <FontAwesomeIcon icon={faComments} className="w-4 h-4 mr-2" /> },
  { name: "Problem Solving", icon: <FontAwesomeIcon icon={faLightbulb} className="w-4 h-4 mr-2" /> },
  { name: "Adaptability", icon: <FontAwesomeIcon icon={faCompass} className="w-4 h-4 mr-2" /> },
  { name: "Time Management", icon: <FontAwesomeIcon icon={faClock} className="w-4 h-4 mr-2" /> }
]

// Rest of the component remains the same

export function SkillsSection() {
  return (
    <section id="skills" className="py-20">
      <h2 className="mb-12 text-3xl font-bold">Skills</h2>
      <div className="grid gap-6 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Technologies</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="grid grid-cols-2 gap-2">
                {technologies.map((tech, index) => (
                  <li key={index} className="flex items-center">
                    {tech.icon}
                    {tech.name}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Soft Skills</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="grid grid-cols-2 gap-2">
                {softSkills.map((skill, index) => (
                  <li key={index} className="flex items-center">
                    {skill.icon}
                    {skill.name}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}