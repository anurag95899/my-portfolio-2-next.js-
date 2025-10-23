"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import SwiperComponent from "@/components/ui/swiper"
import { SwiperSlide } from 'swiper/react'
import { 
  Building2, 
  Calendar, 
  MapPin, 
  ArrowRight, 
  Star,
  TrendingUp,
  Users,
  Award,
  Mail
} from "lucide-react"
import Link from "next/link"

const roles = [
  {
    company: "Magnet Brains Software Technology Pvt. Ltd.",
    role: "Associate Software Developer",
    period: "March 2024 — April 2025",
    location: "Bhopal, Madhya Pradesh",
    type: "Full-time",
    logo: "💡",
    achievements: [
      "Worked on Pabbly Connect, a workflow automation SaaS platform used by 100K+ users.",
      "Developed and optimized REST APIs, improving data processing speed by 25%.",
      "Integrated third-party applications and maintained scalable backend services.",
      "Collaborated with the frontend team to enhance UI/UX for smoother automation flow."
    ],
    technologies: ["Node.js", "Express", "MongoDB", "React", "REST API", "AWS Lambda"],
    metrics: {
      users: "100K+",
      performance: "+25%",
      integrations: "50+"
    }
  },
  {
    company: "Octopus Technology",
    role: "Full Stack Developer",
    period: "May 2025 — September 2025",
    location: "Surat, Gujarat",
    type: "Full-time",
    logo: "🐙",
    achievements: [
      "Developed end-to-end web applications for internal automation and client portals.",
      "Built reusable React components and optimized backend APIs for better scalability.",
      "Implemented authentication and authorization using JWT and middleware security layers.",
      "Collaborated closely with the UI/UX team to ensure responsiveness across all devices."
    ],
    technologies: ["React", "Next.js", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    metrics: {
      projects: "2+",
      performance: "+30%",
      teamSize: "6"
    }
  }
];


export default function Experience() {
  return (
    <section id="experience" className="w-full py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-4">
              Professional Experience
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Building impactful products and leading teams across diverse technology landscapes.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Swiper with extended background but contained layout */}
      <div className="relative w-full bg-gradient-to-br from-primary/5 via-transparent to-accent/5 py-8 rounded-3xl overflow-hidden">
        <SwiperComponent
          className="experience-swiper"
          autoplay={true}
          autoplayDelay={5000}
          slidesPerView={1}
          spaceBetween={30}
          loop={true}
          navigation={true}
          pagination={true}
          breakpoints={{
            640: {
              slidesPerView: 1,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 1,
              spaceBetween: 24,
            },
            1024: {
              slidesPerView: 1,
              spaceBetween: 30,
            },
          }}
        >
          {roles.map((role, index) => (
            <SwiperSlide key={role.company}>
              <div className="px-2 sm:px-4 md:px-8 lg:px-12">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative bg-card/95 border rounded-xl md:rounded-2xl p-4 sm:p-6 md:p-8 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden h-full max-w-sm sm:max-w-2xl md:max-w-4xl mx-auto backdrop-blur-sm"
                >
                {/* Background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4 sm:mb-6 gap-3 sm:gap-0">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className="text-2xl sm:text-3xl">{role.logo}</div>
                      <div>
                        <h3 className="font-semibold text-lg sm:text-xl group-hover:text-primary transition-colors">
                          {role.role}
                        </h3>
                        <p className="text-primary font-medium text-base sm:text-lg">{role.company}</p>
                      </div>
                    </div>
                    <div className="text-left sm:text-right">
                      <div className="flex items-center gap-1 text-xs sm:text-sm text-muted-foreground mb-1">
                        <Calendar size={14} className="sm:w-4 sm:h-4" />
                        {role.period}
                      </div>
                      <div className="flex items-center gap-1 text-xs sm:text-sm text-muted-foreground">
                        <MapPin size={14} className="sm:w-4 sm:h-4" />
                        {role.location}
                      </div>
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="flex flex-wrap gap-2 sm:gap-4 mb-4 sm:mb-6">
                    {Object.entries(role.metrics).map(([key, value]) => (
                      <div key={key} className="flex items-center gap-1 sm:gap-2 bg-muted/50 rounded-lg px-2 sm:px-4 py-1.5 sm:py-2">
                        <TrendingUp size={14} className="text-primary sm:w-4 sm:h-4" />
                        <span className="text-xs sm:text-sm font-medium">{value}</span>
                        <span className="text-xs text-muted-foreground capitalize hidden sm:inline">{key}</span>
                      </div>
                    ))}
                  </div>

                  {/* Achievements */}
                  <div className="mb-4 sm:mb-6">
                    <h4 className="font-medium text-sm sm:text-base text-muted-foreground mb-2 sm:mb-3 flex items-center gap-2">
                      <Award size={16} className="sm:w-5 sm:h-5" />
                      Key Achievements
                    </h4>
                    <ul className="space-y-2 sm:space-y-3">
                      {role.achievements.map((achievement, achievementIndex) => (
                        <motion.li
                          key={achievement}
                          initial={{ x: -20, opacity: 0 }}
                          whileInView={{ x: 0, opacity: 1 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ 
                            duration: 0.4, 
                            delay: index * 0.1 + 0.2 + (achievementIndex * 0.1) 
                          }}
                          className="flex items-start gap-2 sm:gap-3 text-xs sm:text-sm"
                        >
                          <ArrowRight size={14} className="text-primary mt-0.5 sm:mt-1 flex-shrink-0 sm:w-4 sm:h-4" />
                          <span className="text-muted-foreground leading-relaxed">{achievement}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className="font-medium text-sm sm:text-base text-muted-foreground mb-2 sm:mb-3 flex items-center gap-2">
                      <Star size={16} className="sm:w-5 sm:h-5" />
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {role.technologies.map((tech, techIndex) => (
                        <motion.div
                          key={tech}
                          initial={{ scale: 0, opacity: 0 }}
                          whileInView={{ scale: 1, opacity: 1 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ 
                            duration: 0.3, 
                            delay: index * 0.1 + 0.3 + (techIndex * 0.05),
                            type: "spring",
                            stiffness: 200
                          }}
                        >
                          <Badge 
                            variant="secondary" 
                            className="text-xs sm:text-sm hover:bg-primary/10 hover:border-primary/20 transition-all duration-200"
                          >
                            {tech}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
                </motion.div>
              </div>
            </SwiperSlide>
          ))}
        </SwiperComponent>
      </div>

      <div className="container mx-auto px-4">
      {/* Call to action */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="text-center mt-16"
      >
        <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl p-8 max-w-3xl mx-auto border border-primary/20">
          <h3 className="font-semibold text-2xl mb-2">Ready to work together?</h3>
          <p className="text-muted-foreground mb-6 text-lg">
            Let's discuss how my experience can help bring your next project to life.
          </p>
          
          {/* Action Buttons */}
          <div className="flex justify-center items-center gap-3 mb-6">
            <Button 
              asChild
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-base font-medium shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Link href="#contact">
                <Mail className="mr-2" size={20} />
                Hire Me
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/images/services/resume_1.pdf" target="_blank" rel="noopener noreferrer">
                See My Resume
              </Link>
            </Button>
          </div>

          {/* Availability Status */}
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <Users size={16} />
            <span>Available for new opportunities</span>
          </div>
        </div>
      </motion.div>
      </div>
    </section>
  )
}
