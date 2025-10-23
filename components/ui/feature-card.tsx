"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"

/**
 * FeatureCard - A reusable card component for displaying projects, services, or other features
 * with consistent styling, hover effects, and responsive design.
 */

interface FeatureCardProps {
  title: string
  desc: string
  image: string
  skills?: string[]
  headerColor: string
  headerTextColor: string
  techBgColor: string
  icon?: React.ComponentType<{ className?: string }>
  footerText?: string
  footerIcon?: React.ComponentType<{ className?: string }>
  linkUrl?: string
  linkTarget?: string
  index: number
}

export default function FeatureCard({
  title,
  desc,
  image,
  skills,
  headerColor,
  headerTextColor,
  techBgColor,
  icon: Icon,
  footerText = "Explore",
  footerIcon: FooterIcon = ExternalLink,
  linkUrl = "#",
  linkTarget = "_blank",
  index
}: FeatureCardProps) {
  return (
    <motion.div
      initial={{ y: 24, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="h-full"
    >
      <div className="group relative h-full p-2 flex flex-col bg-card dark:bg-card-alt rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
        {/* Image Section */}
        <div className="relative h-60 overflow-hidden  rounded-2xl">
          <Image
            src={image || "/placeholder.svg"}
            alt={title}
            fill
            className="object-contain group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Icon overlay (if provided) */}
          {Icon && (
            <div className="absolute top-4 right-4 h-12 w-12 rounded-lg bg-card/90 dark:bg-card-alt/90 text-primary flex items-center justify-center shadow-lg">
              <Icon className="h-6 w-6" />
            </div>
          )}
        </div>

        {/* Header Section with Color */}
        <div className={`${headerColor} dark:bg-card-alt p-6 flex-1`}>
          <h3 className={`text-3xl font-bold ${headerTextColor} dark:text-card-alt-foreground mb-3`}>
            {title}
          </h3>
          <p className={`text-base ${headerTextColor} dark:text-card-alt-foreground/80 opacity-80 mb-5`}>
            {desc}
          </p>
          
          {/* Skills/Tech Tags */}
          {skills && skills.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, skillIndex) => (
                <span
                  key={skill}
                  className={`${techBgColor} dark:bg-card/60 ${headerTextColor} dark:text-card-alt-foreground text-sm px-4 py-2 rounded-full font-medium`}
                >
                  {skill}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Footer Section */}
        <div className="bg-card dark:bg-card-alt p-6 flex items-center justify-between">
          <span className="text-base font-medium text-gray-700 dark:text-card-alt-foreground">{footerText}</span>
          <Button asChild variant="ghost" size="sm" className="p-2 hover:bg-gray-100 dark:hover:bg-card/60">
            <Link href={linkUrl} target={linkTarget} rel="noopener noreferrer" className="flex items-center">
              <FooterIcon className="h-4 w-4 text-gray-600 dark:text-card-alt-foreground/70" />
            </Link>
          </Button>
        </div>
      </div>
    </motion.div>
  )
}
