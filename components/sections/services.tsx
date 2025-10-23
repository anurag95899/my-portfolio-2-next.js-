"use client"

import { Code, MonitorSmartphone, LayoutDashboard, Database, Cloud, Server, Shield } from "lucide-react"
import SwiperComponent from "@/components/ui/swiper"
import { SwiperSlide } from 'swiper/react'
import FeatureCard from "@/components/ui/feature-card"

const services = [
  {
    icon: MonitorSmartphone,
    title: "Web Development",
    desc: "End-to-end websites and apps with performance and accessibility at the core.",
    image: "/images/services/web_development.jpg",
    category: "Development",
    headerColor: "bg-blue-100",
    headerTextColor: "text-blue-900",
    techBgColor: "bg-blue-200",
  },
  {
    icon: Code,
    title: "Frontend Engineering",
    desc: "Modern UI with React, Next.js, TypeScript, and high-quality component systems.",
    image: "/images/services/frontend_eng.jpg",
    category: "Frontend",
    headerColor: "bg-green-100",
    headerTextColor: "text-green-900",
    techBgColor: "bg-green-200",
  },
  {
    icon: LayoutDashboard,
    title: "UI/UX Design",
    desc: "Clean interfaces, intuitive flows, and micro-interactions that delight users.",
    image: "/images/services/ui_ux.png",
    category: "Design",
    headerColor: "bg-purple-100",
    headerTextColor: "text-purple-900",
    techBgColor: "bg-purple-200",
  },
  {
    icon: Database,
    title: "Backend Development",
    desc: "Robust and scalable APIs with Node.js, Express, and MongoDB ensuring high performance and security.",
    image: "/images/services/backend_development.png",
    category: "Backend",
    headerColor: "bg-orange-100",
    headerTextColor: "text-orange-900",
    techBgColor: "bg-orange-200",
  },
  {
    icon: Cloud,
    title: "API Integration & Automation",
    desc: "Connect apps and automate workflows using REST APIs, third-party integrations, and tools like Pabbly & Zapier.",
    image: "/images/services/api_inte.jpg",
    category: "Automation",
    headerColor: "bg-teal-100",
    headerTextColor: "text-teal-900",
    techBgColor: "bg-teal-200",
  },
  {
    icon: Server,
    title: "Deployment & DevOps",
    desc: "Streamlined CI/CD pipelines, server setup, and cloud deployment using AWS, Vercel, and Docker.",
    image: "/images/services/DevOps-Services.png",
    category: "DevOps",
    headerColor: "bg-gray-100",
    headerTextColor: "text-gray-900",
    techBgColor: "bg-gray-200",
  },
  {
    icon: Shield,
    title: "Maintenance & Optimization",
    desc: "Ongoing support, code optimization, bug fixing, and performance enhancements for long-term reliability.",
    image: "/images/services/maintain_service.png",
    category: "Support",
    headerColor: "bg-yellow-100",
    headerTextColor: "text-yellow-900",
    techBgColor: "bg-yellow-200",
  },
];


export default function Services() {
  return (
    <section id="services" className="container mx-auto px-4 py-16 md:py-20 overflow-visible">
      <div className="max-w-2xl">
        <h2 className="font-serif text-3xl md:text-4xl">Services</h2>
        <p className="text-muted-foreground mt-2">Practical solutions tailored to your product and users.</p>
      </div>

      <div className="mt-8 px-4 md:px-8">
        <div className="relative w-full bg-gradient-to-br from-primary/5 via-transparent to-accent/5 overflow-hidden rounded-2xl p-1.5">
          <SwiperComponent
            className="services-swiper"
            autoplay={true}
            autoplayDelay={5000}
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
            {services.map((service, i) => (
              <SwiperSlide key={service.title}>
                <FeatureCard
                  title={service.title}
                  desc={service.desc}
                  image={service.image}
                  headerColor={service.headerColor}
                  headerTextColor={service.headerTextColor}
                  techBgColor={service.techBgColor}
                  icon={service.icon}
                  footerText="Learn More"
                  linkUrl="#contact"
                  linkTarget="_self"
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
