"use client"

import * as React from "react"
import { AlertCircle, Lightbulb, TerminalSquare } from "lucide-react"

interface CalloutProps {
    type?: "pro-tip" | "pitfall" | "template"
    title: string
    children: React.ReactNode
}

export function Callout({ type = "pro-tip", title, children }: CalloutProps) {
    const Icon = type === "pro-tip" ? Lightbulb : type === "pitfall" ? AlertCircle : TerminalSquare

    return (
        <div className={`my-6 flex gap-4 rounded-xl border p-4 shadow-sm bg-muted/30`}>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-background border">
                <Icon className="h-5 w-5 text-primary" />
            </div>
            <div>
                <h4 className="mb-1 font-semibold leading-none tracking-tight">{title}</h4>
                <div className="text-muted-foreground text-sm prose dark:prose-invert max-w-none">
                    {children}
                </div>
            </div>
        </div>
    )
}
