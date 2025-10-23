"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import Link from "next/link"

export default function Hero() {
  return (
    <section id="home" className="relative">
      <div className="container mx-auto px-4 py-20 md:py-28">
        <div className="grid md:grid-cols-[1.1fr,0.9fr] gap-10 items-center">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-sm uppercase tracking-widest text-primary font-medium">Software Developer</p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-balance">
              I build fast, accessible web experiences.
            </h1>
            <p className="text-muted-foreground max-w-prose">
              Specializing in modern frontend, performance, and delightful UX. I craft scalable products with clean code
              and thoughtful design.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild className="bg-primary hover:bg-primary/90">
                <Link href="#projects">View Projects</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="#contact">Let’s Work Together</Link>
              </Button>
            </div>
            <ul className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <li>React • Next.js</li>
              <li>TypeScript</li>
              <li>UI/UX</li>
              <li>Performance</li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="relative rounded-2xl overflow-hidden ring-1 ring-border shadow-lg">
              <Image
                src="/images/my-photo-1.jpg"
                alt="Portrait of the developer"
                width={520}
                height={520}
                className="object-cover"
                style={{ width: "auto", height: "auto" }}
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
