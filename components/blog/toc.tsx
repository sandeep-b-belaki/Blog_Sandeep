"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface TocItem {
    id: string
    title: string
    level: number
}

interface TocProps {
    items: TocItem[]
}

export function TableOfContents({ items }: TocProps) {
    const [activeId, setActiveId] = React.useState<string>("")

    React.useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveId(entry.target.id)
                    }
                })
            },
            { rootMargin: "0% 0% -80% 0%" }
        )

        items.forEach((item) => {
            const el = document.getElementById(item.id)
            if (el) observer.observe(el)
        })

        return () => {
            items.forEach((item) => {
                const el = document.getElementById(item.id)
                if (el) observer.unobserve(el)
            })
        }
    }, [items])

    return (
        <nav className="space-y-1">
            {items.map((item) => {
                const isActive = activeId === item.id
                return (
                    <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={(e) => {
                            e.preventDefault();
                            const el = document.getElementById(item.id);
                            if (el) {
                                el.scrollIntoView({ behavior: 'smooth' });
                                // We also update the URL hash
                                history.pushState(null, '', `#${item.id}`);
                            }
                        }}
                        className={cn(
                            "block text-sm transition-colors hover:text-foreground",
                            item.level === 3 ? "ml-4" : "font-medium",
                            isActive ? "text-primary font-semibold" : "text-muted-foreground"
                        )}
                    >
                        {item.title}
                    </a>
                )
            })}
        </nav>
    )
}
