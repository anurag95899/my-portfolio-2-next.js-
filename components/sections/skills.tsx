"use client"

import { motion } from "framer-motion"
import { Target, Sparkles } from "lucide-react"
import { 
  SiJavascript,
  SiReact,
  SiTypescript,
  SiNextdotjs,
  SiNodedotjs,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiAmazon,
  SiDocker,
  SiGit,
  SiFigma
} from "react-icons/si"
import { FaJava } from "react-icons/fa"

// Technology Skills with Real React Icons
const techSkills = [
  { 
    name: "JavaScript", 
    icon: SiJavascript,
    color: "bg-gradient-to-br from-yellow-400 via-yellow-500 to-orange-500",
    textColor: "text-black",
    glow: "shadow-yellow-500/50"
  },
  { 
    name: "React", 
    icon: SiReact,
    color: "bg-gradient-to-br from-cyan-400 via-blue-500 to-blue-600",
    textColor: "text-white",
    glow: "shadow-blue-500/50"
  },
  { 
    name: "TypeScript", 
    icon: SiTypescript,
    color: "bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700",
    textColor: "text-white",
    glow: "shadow-blue-500/50"
  },
  { 
    name: "Next.js", 
    icon: SiNextdotjs,
    color: "bg-gradient-to-br from-gray-800 via-gray-900 to-black",
    textColor: "text-white",
    glow: "shadow-gray-500/50"
  },
  { 
    name: "Node.js", 
    icon: SiNodedotjs,
    color: "bg-gradient-to-br from-green-500 via-green-600 to-green-700",
    textColor: "text-white",
    glow: "shadow-green-500/50"
  },
  { 
    name: "MongoDB", 
    icon: SiMongodb,
    color: "bg-gradient-to-br from-green-600 via-green-700 to-emerald-800",
    textColor: "text-white",
    glow: "shadow-green-500/50"
  },
  { 
    name: "PostgreSQL", 
    icon: SiPostgresql,
    color: "bg-gradient-to-br from-blue-700 via-indigo-700 to-purple-700",
    textColor: "text-white",
    glow: "shadow-blue-500/50"
  },
  { 
    name: "MySQL", 
    icon: SiMysql,
    color: "bg-gradient-to-br from-blue-600 via-blue-700 to-orange-500",
    textColor: "text-white",
    glow: "shadow-blue-500/50"
  },
  { 
    name: "Java", 
    icon: FaJava,
    color: "bg-gradient-to-br from-red-500 via-orange-500 to-yellow-500",
    textColor: "text-white",
    glow: "shadow-red-500/50"
  },
  { 
    name: "AWS", 
    icon: SiAmazon,
    color: "bg-gradient-to-br from-orange-400 via-orange-500 to-yellow-500",
    textColor: "text-black",
    glow: "shadow-orange-500/50"
  },
  { 
    name: "Docker", 
    icon: SiDocker,
    color: "bg-gradient-to-br from-blue-500 via-blue-600 to-cyan-600",
    textColor: "text-white",
    glow: "shadow-blue-500/50"
  },
  { 
    name: "Git", 
    icon: SiGit,
    color: "bg-gradient-to-br from-orange-500 via-red-500 to-red-600",
    textColor: "text-white",
    glow: "shadow-red-500/50"
  },
  { 
    name: "Figma", 
    icon: SiFigma,
    color: "bg-gradient-to-br from-purple-500 via-pink-500 to-purple-600",
    textColor: "text-white",
    glow: "shadow-purple-500/50"
  },
]


export default function Skills() {
  const renderHexSkills = () => (
    <div className="relative">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="h-full w-full bg-grid"></div>
      </div>
      
      {/* Technology Skills Grid */}
      <div className="relative grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-8 p-8">
        {techSkills.map((skill, index) => {
  return (
          <motion.div
            key={skill.name}
              initial={{ 
                scale: 0, 
                opacity: 0, 
                y: 50
              }}
              whileInView={{ 
                scale: 1, 
                opacity: 1, 
                y: 0
              }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ 
                duration: 0.8, 
              delay: index * 0.1,
              type: "spring",
                stiffness: 100,
                damping: 15
              }}
              whileHover={{
                scale: 1.1,
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="group cursor-pointer"
            >
              {/* Modern Rounded Square Container */}
              <div className="relative w-32 h-32 mx-auto">
                {/* Rounded Square Shape */}
                <div className={`
                  absolute inset-0 
                  ${skill.color}
                  rounded-3xl
                  transform transition-all duration-300
                  group-hover:scale-105
                  group-hover:rotate-6
                  group-hover:shadow-2xl
                  shadow-lg
                  border-2 border-white/30
                  backdrop-blur-sm
                `}
                >
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-3xl"></div>
                  
                  {/* Technology Icon */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.6 }}
                      className="flex items-center justify-center"
                    >
                      <skill.icon 
                        size={40} 
                        className={`${skill.textColor} drop-shadow-lg`}
                      />
                    </motion.div>
                  </div>
                  
                  {/* Floating Particles */}
                  <div className="absolute inset-0 overflow-hidden rounded-3xl">
                    {[...Array(4)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-white/40 rounded-full"
                        style={{
                          left: `${25 + (i * 25)}%`,
                          top: `${25 + (i % 2) * 50}%`
                        }}
                        animate={{
                          y: [0, -8, 0],
                          opacity: [0.4, 0.9, 0.4],
                          scale: [1, 1.3, 1]
                        }}
                        transition={{
                          duration: 1.5 + i * 0.2,
                          repeat: Infinity,
                          delay: i * 0.3
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Skill Info */}
              <div className="mt-4 text-center">
                <motion.h3 
                  className="font-bold text-lg text-gray-800 dark:text-gray-200 group-hover:text-primary transition-colors"
                  whileHover={{ scale: 1.05 }}
                >
                  {skill.name}
                </motion.h3>
            </div>
              
              {/* Hover Glow Effect */}
              <div className={`
                absolute inset-0 -z-10 
                ${skill.color} 
                blur-xl opacity-0 
                group-hover:opacity-30 
                transition-opacity duration-500
                rounded-3xl
              `}
              ></div>
          </motion.div>
        )
      })}
    </div>

      {/* Floating Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 opacity-10">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <Sparkles size={80} className="text-primary" />
        </motion.div>
    </div>

      <div className="absolute bottom-10 right-10 w-16 h-16 opacity-10">
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          <Target size={64} className="text-accent" />
          </motion.div>
      </div>
      </div>
  )


  return (
    <section id="skills" className="container mx-auto px-4 py-16 md:py-20 overflow-hidden">
      <div className="max-w-6xl mx-auto text-center mb-16">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-block"
          >
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-4 text-gray-900 dark:text-gray-100">
              Technical Skills
            </h2>
          </motion.div>
          <motion.p 
            className="text-muted-foreground text-lg max-w-3xl mx-auto"
            initial={{ y: 10, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            A comprehensive toolkit for building modern, scalable applications across the full stack.
            <span className="block mt-2 text-sm text-primary font-medium">
              Hover over each skill to discover more details
            </span>
          </motion.p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        {renderHexSkills()}
      </motion.div>
    </section>
  )
}
