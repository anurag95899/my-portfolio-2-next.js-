"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import Link from "next/link"

export default function ContactCTA() {
  const handleEmailClick = () => {
    const to = "anuragyadavdev03@gmail.com"
    const subject = encodeURIComponent("Project Inquiry")
    const body = encodeURIComponent("Hi Anurag,\n\nI came across your portfolio and would like to discuss a project.")
    const gmailUrl = `https://mail.google.com/mail/?view=cm&to=${to}&su=${subject}&body=${body}&fs=1&tf=1`
    const mailtoUrl = `mailto:${to}?subject=${subject}&body=${body}`
    const win = window.open(gmailUrl, "_blank")
    // Fallback if popup blocked or user not logged in
    if (!win) {
      window.location.href = mailtoUrl
    } else {
      setTimeout(() => {
        try {
          if (win.closed) return
        } catch (e) {
          // ignore cross-origin check
        }
      }, 200)
    }
  }
  return (
    <section id="contact" className="container mx-auto px-4 py-16 md:py-24">
      <motion.div
        initial={{ scale: 0.98, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45 }}
        className="rounded-2xl border p-8 md:p-10 bg-card"
      >
        <h2 className="font-serif text-3xl md:text-4xl">Let’s build something great</h2>
        <p className="text-muted-foreground mt-2 max-w-prose">
          I’m available for freelance projects and collaborations. Tell me about your product, and I’ll suggest a path
          forward.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={handleEmailClick} className="bg-primary hover:bg-primary/90">
            Email Me
          </Button>

          <Button asChild variant="outline">
            <Link href="/images/services/resume_1.pdf" target="_blank" rel="noopener noreferrer">
              Check My Resume
            </Link>
          </Button>
        </div>
      </motion.div>
    </section>
  )
}
