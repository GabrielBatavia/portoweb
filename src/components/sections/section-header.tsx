import { cn } from "@/lib/utils"
import Link from "next/link"
import { BoxReveal } from "../reveal-animations"
import { ReactNode } from "react"

export const SectionHeader = ({ id, title, desc, className }: { id: string, title: string | ReactNode, desc?: string, className?: string }) => {
  return (

    <div className={cn("top-[70px] sticky mb-96", className)}>
      <Link href={`#${id}`}>
        <BoxReveal width="100%" boxColor="hsl(var(--primary) / 0.85)">
          <h2
            className={cn(
              "text-4xl text-center md:text-7xl font-bold tracking-tight",
              "text-foreground"
            )}
          >
            {title}
          </h2>
        </BoxReveal>
      </Link>
      <p className="mx-auto mt-3 line-clamp-4 max-w-3xl font-normal text-sm sm:text-base text-center text-muted-foreground">
        {desc}
      </p>
    </div>
  )
}
