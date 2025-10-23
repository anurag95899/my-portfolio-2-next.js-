"use client"

import Link from "next/link"

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 group">
      {/* Logo Icon with Initials */}
      <div className="relative w-10 h-10 flex items-center justify-center bg-primary rounded-lg shadow-md group-hover:shadow-lg transition-all duration-300 group-hover:scale-105">
        <span className="text-primary-foreground font-bold text-lg">AY</span>
        {/* Accent corner */}
        <div className="absolute top-0 right-0 w-2 h-2 bg-accent rounded-bl-lg"></div>
      </div>
      
      {/* Text Logo */}
      <div className="flex flex-col leading-none">
        <span className="font-serif text-lg font-bold text-foreground group-hover:text-primary transition-colors">
          Anurag Yadav
        </span>
        <span className="text-[10px] text-muted-foreground tracking-wider uppercase">
          Developer
        </span>
      </div>
    </Link>
  )
}

