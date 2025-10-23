"use client"

import SwiperComponent from "@/components/ui/swiper"
import { SwiperSlide } from 'swiper/react'
import FeatureCard from "@/components/ui/feature-card"

const projects = [
  {
    title: "Legaliser",
    desc: "Interactive legal compliance and documentation platform.",
    image: "/images/projects/legalliser.png",
    liveUrl: "https://example.com/legalliser",
    tech: ["React", "Next.js", "TypeScript", "Tailwind CSS","RestAPI","MongoDB","Express","Node Js","OpenAI API"],
    category: "Web Development",
    headerColor: "bg-[#CDBCA8]",
    headerTextColor: "text-[#201E1F]",
    techBgColor: "bg-[#e8ded2]",
  },
  {
    title: "Pabbly Chatflow",
    desc: "Intelligent chatbot with natural language processing and workflow automation.",
    image: "/images/projects/pabbly_chatflow.png",
    liveUrl: "https://www.pabbly.com/chatflow/inr/",
    tech: ["MERN", "OpenAI API", "FastAPI", "Redis","MySQL","WebSockets"],
    category: "AI/ML",
    headerColor: "bg-[#6B7A89]",
    headerTextColor: "text-white",
    techBgColor: "bg-[#8a98a6]",
  },
  {
    title: "Pabbly Connect",
    desc: "Comprehensive integration platform with API connectivity and automation.",
    image: "/images/projects/pabbly_connect.png",
    liveUrl: "https://www.pabbly.com/connect/inr/",
    tech: ["React", "Express.js", "MongoDB", "REST API","Node Js","MySQL","AWS"],
    category: "Web Development",
    headerColor: "bg-[#675C5A]",
    headerTextColor: "text-white",
    techBgColor: "bg-[#8b7f7c]",
  },
]

export default function Projects() {
  return (
    <section id="projects" className="container mx-auto px-4 py-16 md:py-20 overflow-visible">
      <div className="max-w-2xl">
        <h2 className="font-serif text-3xl md:text-4xl">Projects</h2>
        <p className="text-muted-foreground mt-2">Selected work showcasing craft and impact.</p>
      </div>

      <div className="mt-8">
        <div className="relative w-full bg-gradient-to-br from-primary/5 via-transparent to-accent/5 overflow-hidden rounded-2xl p-4">
          <SwiperComponent
            className="projects-swiper"
            autoplay={true}
            autoplayDelay={4000}
            slidesPerView={1}
            spaceBetween={20}
            loop={true}
            navigation={true}
            pagination={true}
          breakpoints={{
            640: {
              slidesPerView: 1,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 24,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 30,
            },
          }}
        >
          {projects.map((p, i) => (
            <SwiperSlide key={p.title}>
              <FeatureCard
                title={p.title}
                desc={p.desc}
                image={p.image}
                skills={p.tech}
                headerColor={p.headerColor}
                headerTextColor={p.headerTextColor}
                techBgColor={p.techBgColor}
                footerText="Explore"
                linkUrl={p.liveUrl}
                linkTarget="_blank"
                index={i}
              />
            </SwiperSlide>
          ))}
        </SwiperComponent>
        </div>
      </div>
    </section>
  )
}
