"use client"

import * as React from "react"
import { LinkIcon } from "lucide-react"

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
    level: 1 | 2 | 3 | 4 | 5 | 6;
    id: string;
}

export function Heading({ level, id, children, className, ...props }: HeadingProps) {
    const Component = `h${level}` as React.ElementType;
    const [copied, setCopied] = React.useState(false);

    const copyLink = async () => {
        try {
            const url = new URL(window.location.href);
            url.hash = id;
            await navigator.clipboard.writeText(url.toString());
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (e) {
            console.error('Failed to copy', e);
        }
    };

    return (
        <Component
            id={id}
            className={`group relative flex scroll-m-20 items-center gap-2 font-bold tracking-tight ${className}`}
            {...props}
        >
            <span className="flex-1">{children}</span>
            <button
                onClick={copyLink}
                className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-primary focus:opacity-100 p-1"
                aria-label="Copy link to heading"
                title="Copy link to heading"
            >
                <LinkIcon className="h-4 w-4" />
            </button>
            {copied && (
                <span className="absolute right-8 text-xs font-normal text-muted-foreground animate-in fade-in duration-200">
                    Copied!
                </span>
            )}
        </Component>
    )
}
